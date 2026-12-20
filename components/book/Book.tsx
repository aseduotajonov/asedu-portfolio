"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { projects } from "@/content/projects";
import { ui } from "@/content/ui";
import { buildPages, clampPage, pageLabel } from "@/lib/book";
import { useMedia } from "@/lib/useMedia";
import AboutSheet from "./AboutSheet";
import Cover from "./Cover";
import Spread from "./Spread";

const pages = buildPages(projects);
const SWIPE_MIN = 50;

export default function Book() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const narrow = useMedia("(max-width: 767px)");
  const reducedMotion = useMedia("(prefers-reduced-motion: reduce)");
  const touchX = useRef<number | null>(null);

  function go(delta: 1 | -1) {
    setDirection(delta);
    setIndex((i) => clampPage(i + delta, pages.length));
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  if (narrow) {
    return (
      <div className="flex flex-col items-start gap-4 py-10">
        <p className="max-w-prose text-lg">{ui.bookNarrow}</p>
        <Link href="/" className="drafting-button">
          <span className="font-display text-lg font-semibold">{ui.backToQuick}</span>
        </Link>
      </div>
    );
  }

  const page = pages[index];
  const project = page.kind === "spread" ? projects.find((p) => p.slug === page.slug)! : null;

  return (
    <div
      data-book
      data-motion={reducedMotion ? "none" : "full"}
      className="book flex flex-col gap-6"
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) >= SWIPE_MIN) go(dx < 0 ? 1 : -1);
      }}
    >
      <div key={index} className="book-page" data-direction={direction} aria-live="polite">
        {page.kind === "cover" && <Cover />}
        {project && <Spread project={project} />}
        {page.kind === "about" && <AboutSheet />}
      </div>
      <nav className="flex items-center justify-between gap-4 border-t border-dashed border-ink/40 pt-4">
        <button type="button" className="drafting-button" onClick={() => go(-1)} disabled={index === 0} aria-label={ui.prevPage}>
          <span aria-hidden="true" className="font-display text-xl">&lsaquo;</span>
        </button>
        <span className="font-display text-xl font-semibold">{pageLabel(index)}</span>
        <button
          type="button"
          className="drafting-button"
          onClick={() => go(1)}
          disabled={index === pages.length - 1}
          aria-label={ui.nextPage}
        >
          <span aria-hidden="true" className="font-display text-xl">&rsaquo;</span>
        </button>
      </nav>
      <p className="text-sm opacity-70">{ui.pageHint}</p>
    </div>
  );
}
