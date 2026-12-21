"use client";

import dynamic from "next/dynamic";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import { projects } from "@/content/projects";
import { ui } from "@/content/ui";
import { deskItems, stepItem } from "@/lib/desk";
import { tourStops } from "@/lib/tour";
import { useMedia } from "@/lib/useMedia";
import DeskPanel from "./DeskPanel";

// The scene needs WebGL and `window`, so it is never rendered on the server.
const DeskScene = dynamic(() => import("./DeskScene"), {
  ssr: false,
  loading: () => <p className="desk-loading">{ui.deskLoading}</p>,
});

const ITEMS = deskItems(projects);
const STOPS = tourStops(ITEMS);

export default function Desk() {
  const [focused, setFocused] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const narrow = useMedia("(max-width: 767px)");
  const reducedMotion = useMedia("(prefers-reduced-motion: reduce)");
  // Task 3 replaces this page with the scroll tour, which writes the progress; until then it stays at the intro.
  const progress = useRef(0);
  const buttons = useRef<Record<string, HTMLButtonElement | null>>({});
  const item = ITEMS.find((i) => i.id === focused) ?? null;

  const close = () => {
    const was = focused;
    setFocused(null);
    if (was) buttons.current[was]?.focus();
  };

  const onKey = useEffectEvent((e: KeyboardEvent) => {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    const t = e.target as HTMLElement | null;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    if (e.key === "Escape" && focused) {
      e.preventDefault();
      close();
    } else if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      setFocused(stepItem(ITEMS, focused, e.key === "ArrowRight" ? 1 : -1));
    }
  });

  useEffect(() => {
    const handler = (e: KeyboardEvent) => onKey(e);
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <div className="desk-app" data-focused={item ? "true" : "false"}>
      <div className="desk-canvas">
        <DeskScene
          items={ITEMS}
          stops={STOPS}
          progress={progress}
          hovered={hovered}
          onPick={setFocused}
          onHover={setHovered}
          narrow={narrow}
          reducedMotion={reducedMotion}
        />
      </div>

      <nav className="desk-items" aria-label={ui.onTheDesk}>
        <p className="desk-hint">{ui.deskHint}</p>
        <ul>
          {ITEMS.map((i) => (
            <li key={i.id}>
              <button
                type="button"
                ref={(el) => {
                  buttons.current[i.id] = el;
                }}
                aria-pressed={focused === i.id}
                data-hovered={hovered === i.id}
                onClick={() => setFocused((cur) => (cur === i.id ? null : i.id))}
                onPointerEnter={() => setHovered(i.id)}
                onPointerLeave={() => setHovered(null)}
              >
                {i.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {item && <DeskPanel key={item.id} item={item} onClose={close} />}
    </div>
  );
}
