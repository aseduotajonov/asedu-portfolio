import type { ReactNode } from "react";
import { ui } from "@/content/ui";
import type { Stop } from "@/lib/tour";

export type ChapterKind = "intro" | "project" | "about" | "contact";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * One chapter of the tour: a tall section the camera holds on while it is read.
 * Every chapter but the intro carries its text on a sheet of drafting paper,
 * placed on the side of the screen away from the object it describes.
 */
export default function Chapter({
  stop,
  index,
  total,
  kind,
  children,
}: {
  stop: Stop;
  index: number;
  total: number;
  kind: ChapterKind;
  children: ReactNode;
}) {
  const titleId = `${stop.id}-title`;
  return (
    <section id={stop.id} className="chapter" data-kind={kind} data-side={stop.side} aria-labelledby={titleId}>
      {kind === "intro" ? (
        children
      ) : (
        <article className="chapter-card">
          <p className="card-sheetno" aria-hidden="true">
            <span>{ui.sheetTitle}</span>
            <span>
              {pad(index)} / {pad(total - 1)}
            </span>
          </p>
          <div className="card-body">{children}</div>
        </article>
      )}
    </section>
  );
}
