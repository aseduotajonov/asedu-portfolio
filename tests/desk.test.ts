import { describe, expect, test } from "vitest";
import { projects } from "@/content/projects";
import { OVERVIEW, deskItems, framedView, stepItem } from "@/lib/desk";

const items = deskItems(projects);

describe("deskItems", () => {
  test("lists the projects in content order, then about and contact", () => {
    expect(items.map((i) => i.id)).toEqual(["prepnova", "shaxmat-polvon", "asha-market", "reja", "about", "contact"]);
    expect(items.map((i) => i.kind)).toEqual(["project", "project", "project", "project", "about", "contact"]);
  });

  test("project items carry their slug and name", () => {
    for (const p of projects) {
      const item = items.find((i) => i.id === p.slug)!;
      expect(item.slug).toBe(p.slug);
      expect(item.label).toBe(p.name);
    }
  });

  test("every item has a camera view that looks at it from closer than the overview", () => {
    const dist = (a: number[], b: number[]) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
    for (const i of items) {
      expect(dist(i.view.eye, i.at)).toBeLessThan(dist(OVERVIEW.eye, i.at));
    }
  });
});

describe("stepItem", () => {
  test("moves forward and back", () => {
    expect(stepItem(items, "prepnova", 1)).toBe("shaxmat-polvon");
    expect(stepItem(items, "shaxmat-polvon", -1)).toBe("prepnova");
  });

  test("wraps at both ends", () => {
    expect(stepItem(items, "contact", 1)).toBe("prepnova");
    expect(stepItem(items, "prepnova", -1)).toBe("contact");
  });

  test("starts from the first or last item when nothing is focused", () => {
    expect(stepItem(items, null, 1)).toBe("prepnova");
    expect(stepItem(items, null, -1)).toBe("contact");
  });
});

describe("framedView", () => {
  const view = { eye: [0, 1, 2] as [number, number, number], target: [0, 0.5, 0] as [number, number, number] };

  test("on wide screens shifts the camera right so the object clears the side panel", () => {
    const v = framedView(view, false);
    expect(v.eye[0]).toBeGreaterThan(0);
    expect(v.target[0] - view.target[0]).toBeCloseTo(v.eye[0] - view.eye[0]);
    expect(v.target[1]).toBe(0.5);
  });

  test("on phones steps back for the narrow screen and lowers the target so the object sits above the bottom sheet", () => {
    const v = framedView(view, true);
    const dist = (a: number[], b: number[]) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
    expect(dist(v.eye, view.target)).toBeGreaterThan(dist(view.eye, view.target) * 1.4);
    expect(v.eye[0]).toBe(view.eye[0]);
    expect(v.target[1]).toBeLessThan(0.5);
  });

  test("does not mutate the input", () => {
    framedView(view, false);
    framedView(view, true);
    expect(view).toEqual({ eye: [0, 1, 2], target: [0, 0.5, 0] });
  });
});
