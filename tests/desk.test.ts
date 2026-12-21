import { describe, expect, test } from "vitest";
import { projects } from "@/content/projects";
import { OVERVIEW, deskItems, stepItem } from "@/lib/desk";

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
