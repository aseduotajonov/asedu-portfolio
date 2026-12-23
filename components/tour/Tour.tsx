"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { projects } from "@/content/projects";
import { ui } from "@/content/ui";
import { deskItems } from "@/lib/desk";
import { INTRO_ID, progressFromRanges, tourStops } from "@/lib/tour";
import { useMedia } from "@/lib/useMedia";
import DeskBoundary from "@/components/desk/DeskBoundary";
import Chapter, { type ChapterKind } from "./Chapter";
import { AboutSheet, ContactSheet, IntroSheet, ProjectSheet } from "./sheets";

// The scene needs WebGL and `window`, so it is never rendered on the server.
const DeskScene = dynamic(() => import("@/components/desk/DeskScene"), {
  ssr: false,
  loading: () => <p className="tour-loading">{ui.deskLoading}</p>,
});

const ITEMS = deskItems(projects);
const STOPS = tourStops(ITEMS);
const LAST = STOPS.length - 1;
const KIND: Record<string, ChapterKind> = Object.fromEntries([
  [INTRO_ID, "intro"],
  ...ITEMS.map((i) => [i.id, i.kind]),
]);

/**
 * How much of a chapter, in viewport heights, counts as its stage. The camera arrives at a
 * chapter when the viewport centre reaches the middle of its first stage-height and holds until
 * the middle of its last stage-height, so a long card is read with the object still framed.
 * For a chapter no taller than this, arrive and leave are both its centre.
 */
const STAGE = 1.3;

/** Without JavaScript the drawings would stay undrawn: show every stroke, balloon and render. */
const NO_JS_CSS =
  "<style>.sketch .ink{stroke-dashoffset:0!important;animation:none!important}" +
  ".sketch .balloon,.sketch .balloon-text{opacity:1!important}" +
  ".sketch .sketch-render{clip-path:none!important}.tour-loading{display:none}</style>";

/** Top of an element in page pixels (sum of offsetTop up the offsetParent chain). */
function pageTop(el: HTMLElement): number {
  let top = 0;
  for (let e: HTMLElement | null = el; e; e = e.offsetParent as HTMLElement | null) top += e.offsetTop;
  return top;
}

export default function Tour() {
  const progress = useRef(0);
  const bar = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState<string | null>(null);
  const narrow = useMedia("(max-width: 767px)");
  const reducedMotion = useMedia("(prefers-reduced-motion: reduce)");

  // Progress is recomputed from layout every time, never accumulated, so it can't drift.
  useEffect(() => {
    let frame = 0;
    let shown = 0;
    const measure = () => {
      frame = 0;
      const vh = window.innerHeight;
      const ranges = STOPS.map((s) => {
        const el = document.getElementById(s.id);
        if (!el) return { arrive: 0, leave: 0 };
        const top = pageTop(el);
        const arrive = top + Math.min(el.offsetHeight, STAGE * vh) / 2;
        return { arrive, leave: Math.max(arrive, top + el.offsetHeight - (STAGE * vh) / 2) };
      });
      const p = progressFromRanges(ranges, window.scrollY + vh / 2);
      progress.current = p;
      if (bar.current) bar.current.style.transform = `scaleX(${LAST ? p / LAST : 0})`;
      const step = Math.round(p);
      if (step !== shown) {
        shown = step;
        setActive(step);
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    // Cards change height as fonts and screenshots arrive; that moves every anchor below them.
    const ro = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(schedule);
    ro?.observe(document.body);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      ro?.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const pick = (id: string) => {
    // The page scrolls under a still pointer: drop the hover so the object doesn't stay lifted.
    setHovered(null);
    document.body.style.cursor = "";
    document.getElementById(id)?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
  };

  return (
    <div className="tour-app">
      <noscript dangerouslySetInnerHTML={{ __html: NO_JS_CSS }} />

      <div className="tour-canvas" aria-hidden="true">
        <DeskBoundary>
          <DeskScene
            items={ITEMS}
            stops={STOPS}
            progress={progress}
            hovered={hovered}
            onPick={pick}
            onHover={setHovered}
            narrow={narrow}
            reducedMotion={reducedMotion}
          />
        </DeskBoundary>
      </div>

      <nav className="tour-rail" aria-label={ui.chapters}>
        <span className="tour-bar" aria-hidden="true">
          <span ref={bar} />
        </span>
        <ol>
          {STOPS.map((s, i) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                aria-current={active === i ? "step" : undefined}
                data-hovered={hovered === s.id}
                onPointerEnter={() => setHovered(s.id)}
                onPointerLeave={() => setHovered(null)}
                onFocus={() => setHovered(s.id)}
                onBlur={() => setHovered(null)}
              >
                <span className="rail-num">
                  {String(i).padStart(2, "0")}
                </span>{" "}
                <span className="rail-label">{s.id === INTRO_ID ? ui.start : s.label}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="tour-chapters">
        {STOPS.map((s, i) => {
          const kind = KIND[s.id] ?? "project";
          return (
            <Chapter key={s.id} stop={s} index={i} total={STOPS.length} kind={kind}>
              {kind === "intro" && <IntroSheet next={STOPS[1]?.id ?? s.id} />}
              {kind === "project" && <ProjectSheet slug={s.id} />}
              {kind === "about" && <AboutSheet />}
              {kind === "contact" && <ContactSheet />}
            </Chapter>
          );
        })}
      </div>
    </div>
  );
}
