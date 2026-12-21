import { OVERVIEW, type DeskItem, type Vec3, type View } from "@/lib/desk";

/** Side of the screen the chapter card sits on. */
export type Side = "left" | "right";

export interface Stop {
  id: string;
  label: string;
  side: Side;
  view: View;
}

export const OVERVIEW_NARROW: View = { eye: [0, 3.3, 6.0], target: [0, 0.05, 0] };
export const INTRO_ID = "intro";

const SIDES: Record<string, Side> = {
  prepnova: "right",
  "shaxmat-polvon": "right",
  "asha-market": "left",
  reja: "left",
  about: "right",
  contact: "left",
};

export function tourStops(items: DeskItem[]): Stop[] {
  return [
    { id: INTRO_ID, label: "Start", side: "left", view: OVERVIEW },
    ...items.map((it): Stop => ({ id: it.id, label: it.label, side: SIDES[it.id] ?? "right", view: it.view })),
  ];
}

/**
 * Shift a close-up so the object stays visible beside the chapter card.
 * Wide: slide the camera sideways so the object lands on the side opposite the card.
 * Narrow: step back to fit the width and aim lower so the object rises above the card.
 */
export function frameFor(view: View, side: Side, narrow: boolean): View {
  const [ex, ey, ez] = view.eye;
  const [tx, ty, tz] = view.target;
  const dist = Math.hypot(ex - tx, ey - ty, ez - tz);
  if (narrow) {
    const back = 1.7;
    return {
      eye: [tx + (ex - tx) * back, ty + (ey - ty) * back, tz + (ez - tz) * back],
      target: [tx, ty - 0.3 * dist, tz],
    };
  }
  const shift = (side === "right" ? 1 : -1) * 0.24 * dist;
  return { eye: [ex + shift, ey, ez], target: [tx + shift, ty, tz] };
}

export function stopView(stop: Stop, narrow: boolean): View {
  if (stop.id === INTRO_ID) return narrow ? OVERVIEW_NARROW : OVERVIEW;
  return frameFor(stop.view, stop.side, narrow);
}

const clamp = (x: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, x));
const lerp3 = (a: Vec3, b: Vec3, t: number): Vec3 => [
  a[0] * (1 - t) + b[0] * t,
  a[1] * (1 - t) + b[1] * t,
  a[2] * (1 - t) + b[2] * t,
];

export function viewAt(stops: Stop[], progress: number, narrow: boolean): View {
  const last = stops.length - 1;
  const p = clamp(progress, 0, last);
  const i = Math.floor(p);
  const f = p - i;
  const x = clamp((f - 0.2) / 0.6, 0, 1);
  const t = x * x * (3 - 2 * x);
  const a = stopView(stops[i], narrow);
  const b = stopView(stops[Math.min(i + 1, last)], narrow);
  return { eye: lerp3(a.eye, b.eye, t), target: lerp3(a.target, b.target, t) };
}

/** Progress (0..n-1) from ascending chapter-centre pixel positions and the viewport centre `y`. */
export function progressFrom(anchors: number[], y: number): number {
  const n = anchors.length;
  if (n === 0 || y <= anchors[0]) return 0;
  if (y >= anchors[n - 1]) return n - 1;
  let k = 0;
  while (k < n - 2 && y >= anchors[k + 1]) k++;
  const gap = anchors[k + 1] - anchors[k];
  if (gap <= 0) return k + 1;
  return k + (y - anchors[k]) / gap;
}
