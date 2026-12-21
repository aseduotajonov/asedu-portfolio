import { expect, test } from "vitest";
import { buildPages, clampPage, nextPage, pageLabel, prevPage, toLeaves, turnedFor } from "@/lib/book";
import { projects } from "@/content/projects";

const pages = buildPages(projects);

test("book runs cover, contents, intro, a spread per project, contact, colophon, back", () => {
  expect(pages.map((p) => p.kind)).toEqual([
    "cover", "contents", "intro",
    "sketch", "text", "sketch", "text", "sketch", "text", "sketch", "text",
    "contact", "colophon", "back",
  ]);
  const slugs = pages.filter((p) => p.kind === "sketch").map((p) => (p as { slug: string }).slug);
  expect(slugs).toEqual(projects.map((p) => p.slug));
});

test("pages pair into leaves: front is a right page, back is the next left page", () => {
  const leaves = toLeaves(pages);
  expect(leaves).toHaveLength(7);
  expect(leaves[0]).toEqual({ front: pages[0], back: pages[1] });
  expect(leaves[6]).toEqual({ front: pages[12], back: pages[13] });
});

test("turnedFor gives how many leaves lie on the left for a page", () => {
  expect([0, 1, 2, 3, 4, 13].map(turnedFor)).toEqual([0, 1, 1, 2, 2, 7]);
});

test("on a wide screen next/prev jump a whole spread", () => {
  expect(nextPage(0, 14, false)).toBe(1);
  expect(nextPage(1, 14, false)).toBe(3);
  expect(nextPage(2, 14, false)).toBe(3);
  expect(nextPage(12, 14, false)).toBe(13);
  expect(nextPage(13, 14, false)).toBe(13);
  expect(prevPage(3, 14, false)).toBe(1);
  expect(prevPage(1, 14, false)).toBe(0);
  expect(prevPage(0, 14, false)).toBe(0);
});

test("on a narrow screen next/prev move one page", () => {
  expect(nextPage(1, 14, true)).toBe(2);
  expect(prevPage(2, 14, true)).toBe(1);
  expect(nextPage(13, 14, true)).toBe(13);
});

test("page labels and clamping", () => {
  expect(pageLabel(0)).toBe("01 //");
  expect(pageLabel(9)).toBe("10 //");
  expect(clampPage(-1, 14)).toBe(0);
  expect(clampPage(99, 14)).toBe(13);
});
