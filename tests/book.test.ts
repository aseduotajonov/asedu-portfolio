import { expect, test } from "vitest";
import { buildPages, clampPage, pageLabel } from "@/lib/book";
import { projects } from "@/content/projects";

test("book is cover, one spread per project in order, then about", () => {
  const pages = buildPages(projects);
  expect(pages).toHaveLength(6);
  expect(pages[0]).toEqual({ kind: "cover" });
  expect(pages.slice(1, 5)).toEqual(projects.map((p) => ({ kind: "spread", slug: p.slug })));
  expect(pages[5]).toEqual({ kind: "about" });
});

test("page labels are two-digit with a drafting slash", () => {
  expect(pageLabel(0)).toBe("01 //");
  expect(pageLabel(9)).toBe("10 //");
});

test("clampPage keeps the index inside the book", () => {
  expect(clampPage(-1, 6)).toBe(0);
  expect(clampPage(99, 6)).toBe(5);
  expect(clampPage(3, 6)).toBe(3);
});
