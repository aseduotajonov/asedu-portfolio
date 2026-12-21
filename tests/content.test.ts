import { describe, expect, test } from "vitest";
import { projects } from "@/content/projects";
import { profile } from "@/content/profile";
import { ui } from "@/content/ui";

describe("projects", () => {
  test("are in the agreed order", () => {
    expect(projects.map((p) => p.slug)).toEqual(["prepnova", "shaxmat-polvon", "asha-market", "reja"]);
  });

  test("carry the agreed statuses", () => {
    expect(projects.map((p) => p.status)).toEqual(["live", "live", "done", "wip"]);
  });

  test("live projects link to an https site", () => {
    for (const p of projects.filter((p) => p.status === "live")) {
      expect(p.url).toMatch(/^https:\/\//);
    }
  });

  test("Reja has no download or repo link", () => {
    const reja = projects.find((p) => p.slug === "reja")!;
    expect(reja.url).toBeUndefined();
    expect(reja.repoUrl).toBeUndefined();
  });

  test("each project has copy and at least 3 diagram parts", () => {
    for (const p of projects) {
      expect(p.problem.trim()).not.toBe("");
      expect(p.built.trim()).not.toBe("");
      expect(p.highlights.length).toBeGreaterThanOrEqual(4);
      for (const h of p.highlights) expect(h.trim()).not.toBe("");
      expect(p.stack.length).toBeGreaterThan(0);
      expect(p.parts.length).toBeGreaterThanOrEqual(3);
      for (const part of p.parts) expect(part.label.trim()).not.toBe("");
    }
  });
});

test("no forbidden copy anywhere", () => {
  const all = JSON.stringify({ projects, profile, ui });
  expect(all).not.toMatch(/40\+|7\+ clients|\d+%|\.apk/i);
});

test("profile contact details", () => {
  expect(profile.name).toBe("Asilbek Otajonov");
  expect(profile.nick).toBe("Asedu");
  expect(profile.email).toBe("aseducoder@gmail.com");
  expect(profile.telegram).toBe("https://t.me/Asilbek_Otajonov");
  expect(profile.github).toBe("https://github.com/aseduotajonov");
});

test("every ui string is filled", () => {
  const keys = ["openDesk", "backToQuick", "liveSite", "statusLive", "statusDone", "statusWip", "launchedLabel",
    "cv", "printCv", "contact", "about", "howIWork", "notFoundTitle", "notFoundHome", "noWebgl",
    "chapters", "start", "scrollCue", "toolbox", "recentWork"];
  for (const k of keys) expect((ui as Record<string, string>)[k]?.trim(), k).toBeTruthy();
});

test("launch dates are absolute, never relative", () => {
  expect(projects[0].launched).toBe("December 2026");
  expect(JSON.stringify({ projects, ui })).not.toMatch(/ago|last week|this week/i);
});
