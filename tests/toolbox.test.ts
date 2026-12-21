import { describe, expect, test } from "vitest";
import { projects } from "@/content/projects";
import type { Project } from "@/content/types";
import { timeline, toolbox } from "@/lib/toolbox";

describe("toolbox", () => {
  test("lists every stack entry of every project exactly once", () => {
    const tools = toolbox(projects);
    for (const p of projects) for (const s of p.stack) expect(tools.filter((t) => t === s), s).toHaveLength(1);
    expect(new Set(tools).size).toBe(tools.length);
    expect(tools.length).toBe(new Set(projects.flatMap((p) => p.stack)).size);
  });

  test("keeps first-seen order", () => {
    const a = { ...projects[0], slug: "a", stack: ["X", "Y"] } as Project;
    const b = { ...projects[0], slug: "b", stack: ["Y", "Z", "X", "W"] } as Project;
    expect(toolbox([a, b])).toEqual(["X", "Y", "Z", "W"]);
  });
});

describe("timeline", () => {
  test("has one entry per project with its name, date and status", () => {
    const t = timeline(projects);
    expect(t).toHaveLength(projects.length);
    expect(t.map((e) => e.slug).sort()).toEqual(projects.map((p) => p.slug).sort());
    for (const e of t) {
      const p = projects.find((x) => x.slug === e.slug)!;
      expect(e).toEqual({ slug: p.slug, name: p.name, date: p.date, status: p.status });
    }
  });

  test("is sorted by date, newest first", () => {
    const mk = (slug: string, date: string) => ({ ...projects[0], slug, name: slug, date }) as Project;
    const t = timeline([mk("old", "2025-03"), mk("new", "2026-11"), mk("mid", "2025-12")]);
    expect(t.map((e) => e.slug)).toEqual(["new", "mid", "old"]);
    const dates = timeline(projects).map((e) => e.date);
    expect(dates).toEqual([...dates].sort().reverse());
  });
});
