"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { projects } from "@/content/projects";
import { ui } from "@/content/ui";
import { buildPages, nextPage, prevPage, toLeaves, turnedFor } from "@/lib/book";
import { useMedia } from "@/lib/useMedia";
import PageContent, { pageTitle } from "./Pages";

const pages = buildPages(projects);
const leaves = toLeaves(pages);
const TOTAL = pages.length;
const LAST_LEAF = leaves.length;
const SWIPE_MIN = 50;
const TURN_MS = 1000;

const toc = [
  { label: ui.about, index: pages.findIndex((p) => p.kind === "intro") },
  ...projects.map((p) => ({
    label: p.name,
    index: pages.findIndex((pg) => pg.kind === "sketch" && pg.slug === p.slug),
  })),
  { label: ui.contact, index: pages.findIndex((p) => p.kind === "contact") },
];

function isTypingTarget(t: EventTarget | null) {
  const el = t as HTMLElement | null;
  return !!el && (el.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName));
}

export default function Book() {
  const [page, setPage] = useState(0);
  const [moving, setMoving] = useState<number | null>(null);
  const narrow = useMedia("(max-width: 767px)");
  const reducedMotion = useMedia("(prefers-reduced-motion: reduce)");
  const touch = useRef<{ x: number; y: number } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const turned = turnedFor(page);

  function goTo(target: number) {
    const from = turnedFor(page);
    const to = turnedFor(target);
    if (from !== to) {
      // The leaf crossing the spine must sit above both stacks while it turns.
      setMoving(to > from ? to - 1 : to);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setMoving(null), TURN_MS);
    }
    setPage(target);
  }
  const next = () => goTo(nextPage(page, TOTAL, narrow));
  const prev = () => goTo(prevPage(page, TOTAL, narrow));

  const onKey = useEffectEvent((e: KeyboardEvent) => {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || isTypingTarget(e.target)) return;
    if (e.key === "ArrowRight") next();
    if (e.key === "ArrowLeft") prev();
  });

  useEffect(() => {
    const listener = (e: KeyboardEvent) => onKey(e);
    window.addEventListener("keydown", listener);
    return () => {
      window.removeEventListener("keydown", listener);
      clearTimeout(timer.current);
    };
  }, []);

  function onFaceClick(e: MouseEvent, isFront: boolean) {
    if ((e.target as HTMLElement).closest("a, button")) return;
    if (narrow || isFront) next();
    else prev();
  }

  const visible = (index: number) => (narrow ? index === page : index === 2 * turned - 1 || index === 2 * turned);
  const state = turned === 0 ? "closed-front" : turned === LAST_LEAF ? "closed-back" : "open";

  return (
    <div className="book-stage">
      <div
        data-book
        data-page={page}
        data-state={state}
        data-side={page % 2 === 0 ? "right" : "left"}
        data-motion={reducedMotion ? "none" : "full"}
        className="book-viewport"
        onTouchStart={(e) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })}
        onTouchEnd={(e) => {
          const start = touch.current;
          touch.current = null;
          if (!start) return;
          const dx = e.changedTouches[0].clientX - start.x;
          const dy = e.changedTouches[0].clientY - start.y;
          if (Math.abs(dx) >= SWIPE_MIN && Math.abs(dx) > Math.abs(dy)) {
            if (dx < 0) next();
            else prev();
          }
        }}
      >
        <div className="book">
          <div className="block block-left" data-empty={turned === 0} aria-hidden="true" />
          <div className="block block-right" data-empty={turned === LAST_LEAF} aria-hidden="true" />
          {leaves.map((leaf, i) => {
            const isTurned = i < turned;
            const z = moving === i ? LAST_LEAF + 5 : isTurned ? i + 1 : LAST_LEAF - i;
            return (
              <div
                key={i}
                className="leaf"
                data-leaf={i}
                data-turned={isTurned}
                data-moving={moving === i}
                style={{ zIndex: z }}
              >
                <div
                  className={`face front ${leaf.front.kind === "cover" ? "face-cover" : ""}`}
                  aria-hidden={!visible(2 * i)}
                  onClick={(e) => onFaceClick(e, true)}
                >
                  <PageContent page={leaf.front} index={2 * i} visible={visible(2 * i)} onJump={goTo} toc={toc} />
                </div>
                <div
                  className={`face back ${leaf.back.kind === "back" ? "face-cover" : ""}`}
                  aria-hidden={!visible(2 * i + 1)}
                  onClick={(e) => onFaceClick(e, false)}
                >
                  <PageContent page={leaf.back} index={2 * i + 1} visible={visible(2 * i + 1)} onJump={goTo} toc={toc} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <nav className="book-nav">
        <button type="button" className="drafting-button" onClick={prev} disabled={page === 0} aria-label={ui.prevPage}>
          <span aria-hidden="true" className="font-display text-xl">&lsaquo;</span>
        </button>
        <p role="status" className="book-status">
          {ui.page} {page + 1} {ui.of} {TOTAL}: {pageTitle(pages[page])}
        </p>
        <button type="button" className="drafting-button" onClick={next} disabled={page === TOTAL - 1} aria-label={ui.nextPage}>
          <span aria-hidden="true" className="font-display text-xl">&rsaquo;</span>
        </button>
      </nav>
      <p className="book-hint">{ui.pageHint}</p>
    </div>
  );
}
