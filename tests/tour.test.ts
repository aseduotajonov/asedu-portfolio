import { describe, expect, test } from "vitest";
import { projects } from "@/content/projects";
import { OVERVIEW, deskItems, type View } from "@/lib/desk";
import { OVERVIEW_NARROW, frameFor, progressFromRanges, stopView, tourStops, viewAt } from "@/lib/tour";

const stops = tourStops(deskItems(projects));

describe("tourStops", () => {
  test("starts with intro, then one stop per desk item", () => {
    expect(stops.map((s) => s.id)).toEqual(["intro", "prepnova", "shaxmat-polvon", "asha-market", "reja", "about", "contact"]);
    expect(stops.map((s) => s.side)).toEqual(["left", "right", "right", "left", "left", "right", "left"]);
    for (const p of projects) {
      expect(stops.find((s) => s.id === p.slug)?.label).toBe(p.name);
    }
  });
});

describe("frameFor", () => {
  const view: View = { eye: [0, 1, 2], target: [0, 0.5, 0] };

  test("wide, card on the right: shifts both points +x equally", () => {
    const v = frameFor(view, "right", false);
    const dx = v.eye[0] - view.eye[0];
    expect(dx).toBeGreaterThan(0);
    expect(v.target[0] - view.target[0]).toBeCloseTo(dx);
    expect(v.eye[1]).toBe(1);
    expect(v.eye[2]).toBe(2);
    expect(v.target[1]).toBe(0.5);
    expect(v.target[2]).toBe(0);
  });

  test("wide, card on the left: shifts both points -x equally", () => {
    const v = frameFor(view, "left", false);
    const dx = v.eye[0] - view.eye[0];
    expect(dx).toBeLessThan(0);
    expect(v.target[0] - view.target[0]).toBeCloseTo(dx);
  });

  test("narrow: scales about the target, aims lower, ignores side", () => {
    const v = frameFor(view, "right", true);
    const d = Math.hypot(0, 0.5, 2);
    expect(v.eye[0]).toBeCloseTo(0);
    expect(v.eye[1]).toBeCloseTo(0.5 + 0.5 * 1.7);
    expect(v.eye[2]).toBeCloseTo(2 * 1.7);
    expect(v.target[0]).toBe(0);
    expect(v.target[1]).toBeCloseTo(0.5 - 0.3 * d);
    expect(v.target[2]).toBe(0);
    expect(frameFor(view, "left", true)).toEqual(v);
  });

  test("does not mutate the input", () => {
    frameFor(view, "right", false);
    frameFor(view, "left", true);
    expect(view).toEqual({ eye: [0, 1, 2], target: [0, 0.5, 0] });
  });
});

describe("stopView", () => {
  test("intro is the unframed overview", () => {
    expect(stopView(stops[0], false)).toEqual(OVERVIEW);
    expect(stopView(stops[0], true)).toEqual(OVERVIEW_NARROW);
  });
});

describe("viewAt", () => {
  test("sits on a stop at integer progress and holds near it", () => {
    expect(viewAt(stops, 2, false)).toEqual(stopView(stops[2], false));
    expect(viewAt(stops, 2.1, false)).toEqual(stopView(stops[2], false));
    expect(viewAt(stops, 2.9, false)).toEqual(stopView(stops[3], false));
  });

  test("halfway is the midpoint", () => {
    const a = stopView(stops[2], false);
    const b = stopView(stops[3], false);
    const v = viewAt(stops, 2.5, false);
    for (let k = 0; k < 3; k++) expect(v.eye[k]).toBeCloseTo((a.eye[k] + b.eye[k]) / 2);
  });

  test("clamps out-of-range progress", () => {
    expect(viewAt(stops, -5, false)).toEqual(stopView(stops[0], false));
    expect(viewAt(stops, 99, false)).toEqual(stopView(stops[stops.length - 1], false));
  });

  test("works for narrow screens", () => {
    expect(viewAt(stops, 2, true)).toEqual(stopView(stops[2], true));
  });
});

describe("progressFromRanges", () => {
  // Chapter 0 holds 100..100, chapter 1 holds 300..500, chapter 2 holds 900..1200.
  const r = [
    { arrive: 100, leave: 100 },
    { arrive: 300, leave: 500 },
    { arrive: 900, leave: 1200 },
  ];

  test("is 0 before the first chapter and the last index after the last", () => {
    expect(progressFromRanges(r, 0)).toBe(0);
    expect(progressFromRanges(r, 100)).toBe(0);
    expect(progressFromRanges(r, 1200)).toBe(2);
    expect(progressFromRanges(r, 5000)).toBe(2);
  });

  test("holds on a chapter for its whole range", () => {
    for (const y of [300, 350, 420, 500]) expect(progressFromRanges(r, y)).toBe(1);
    for (const y of [900, 1000, 1199]) expect(progressFromRanges(r, y)).toBe(2);
  });

  test("interpolates between one chapter's leave and the next one's arrive", () => {
    expect(progressFromRanges(r, 200)).toBeCloseTo(0.5);
    expect(progressFromRanges(r, 600)).toBeCloseTo(1.25);
    expect(progressFromRanges(r, 800)).toBeCloseTo(1.75);
  });

  test("handles empty input and zero-length gaps", () => {
    expect(progressFromRanges([], 50)).toBe(0);
    const p = progressFromRanges([{ arrive: 0, leave: 100 }, { arrive: 100, leave: 100 }], 100);
    expect(Number.isFinite(p)).toBe(true);
    expect(p).toBeGreaterThanOrEqual(0);
    expect(p).toBeLessThanOrEqual(1);
  });
});
