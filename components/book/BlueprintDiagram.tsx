"use client";

import { useState } from "react";
import type { Project } from "@/content/types";
import { ui } from "@/content/ui";

const W = 360;
const BLOCK_W = 200;
const BLOCK_H = 34;

/** Assembled: layers stacked tight. Exploded: spread apart with part balloons. */
function blockY(i: number, exploded: boolean) {
  return exploded ? 18 + i * 54 : 70 + i * 12;
}

export default function BlueprintDiagram({ project }: { project: Project }) {
  const [open, setOpen] = useState<Set<string>>(new Set());
  const allOpen = open.size === project.parts.length;
  const exploded = open.size > 0;
  const height = Math.max(220, 36 + project.parts.length * 54);

  function toggle(id: string) {
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function toggleAll() {
    setOpen(allOpen ? new Set() : new Set(project.parts.map((p) => p.id)));
  }

  return (
    <figure className="blueprint flex flex-col gap-4">
      <svg viewBox={`0 0 ${W} ${height}`} className="w-full" data-exploded={exploded} role="group" aria-label={`${ui.drawingOf} ${project.name}`}>
        {project.parts.map((part, i) => {
          const y = blockY(i, exploded);
          const isOpen = open.has(part.id);
          const cx = 40 + BLOCK_W + 64;
          return (
            <g
              key={part.id}
              role="button"
              tabIndex={0}
              aria-label={`${ui.part} ${i + 1}`}
              aria-expanded={isOpen}
              onClick={() => toggle(part.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  toggle(part.id);
                }
              }}
              className="blueprint-part"
              style={{ transform: `translateY(${y}px)` }}
            >
              <rect x={40} y={0} width={BLOCK_W} height={BLOCK_H} className={isOpen ? "part-box is-open" : "part-box"} />
              <line x1={40 + BLOCK_W} y1={BLOCK_H / 2} x2={cx - 13} y2={BLOCK_H / 2} className="leader" />
              <circle cx={cx} cy={BLOCK_H / 2} r={13} className="balloon" />
              <text x={cx} y={BLOCK_H / 2 + 5} textAnchor="middle" className="balloon-text">
                {i + 1}
              </text>
            </g>
          );
        })}
      </svg>
      <button type="button" onClick={toggleAll} aria-pressed={allOpen} className="drafting-button self-start">
        <span className="font-display text-lg font-semibold">{ui.explode}</span>
      </button>
      {exploded && (
        <ol className="callouts flex flex-col gap-1 text-sm">
          {project.parts.map((part, i) =>
            open.has(part.id) ? (
              <li key={part.id} data-testid="callout" className="flex items-baseline gap-2">
                <span className="callout-num">{i + 1}</span>
                <span>{part.label}</span>
              </li>
            ) : null,
          )}
        </ol>
      )}
    </figure>
  );
}
