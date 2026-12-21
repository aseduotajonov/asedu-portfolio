import { describe, expect, test } from "vitest";
import { projects } from "@/content/projects";
import { OVERVIEW, deskItems, type View } from "@/lib/desk";
import { OVERVIEW_NARROW, frameFor, progressFrom, stopView, tourStops, viewAt } from "@/lib/tour";

const stops = tourStops(deskItems(projects));
const dist = (v: View) =>
  Math.hypot(v.eye[0] - v.target[0], v.eye[1] - v.target[1], v.eye[2] - v.target[2]);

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

  test("narrow: steps back 1.7x and lowers the target", () => {
    const v = frameFor(view, "right", true);
    const d = Math.hypot(0, 0.5, 2);
    expect(Math.hypot(v.eye[0] - view.target[0], v.eye[1] - view.target[1], v.eye[2] - view.target[2])).toBeCloseTo(d * 1.7);
    expect(v.target[1]).toBeLessThan(0.5);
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

  test("dist helper sanity", () => {
    expect(dist(viewAt(stops, 0, false))).toBeGreaterThan(0);
  });
});

describe("progressFrom", () => {
  const a = [100, 300, 700];
  test("maps page position to progress", () => {
    expect(progressFrom(a, 0)).toBe(0);
    expect(progressFrom(a, 100)).toBe(0);
    expect(progressFrom(a, 200)).toBeCloseTo(0.5);
    expect(progressFrom(a, 500)).toBeCloseTo(1.5);
    expect(progressFrom(a, 700)).toBe(2);
    expect(progressFrom(a, 900)).toBe(2);
  });

  test("handles empty and zero-length gaps", () => {
    expect(progressFrom([], 50)).toBe(0);
    const p = progressFrom([100, 100], 100);
    expect(Number.isFinite(p)).toBe(true);
    expect(p).toBeGreaterThanOrEqual(0);
    expect(p).toBeLessThanOrEqual(1);
  });
});
