import type { Project } from "@/content/types";

export type BookPage =
  | { kind: "cover" }
  | { kind: "contents" }
  | { kind: "intro" }
  | { kind: "sketch"; slug: string }
  | { kind: "text"; slug: string }
  | { kind: "contact" }
  | { kind: "colophon" }
  | { kind: "back" };

/** One physical sheet: its front is a right-hand page, its back the next left-hand page. */
export interface Leaf {
  front: BookPage;
  back: BookPage;
}

export function buildPages(projects: Project[]): BookPage[] {
  return [
    { kind: "cover" },
    { kind: "contents" },
    { kind: "intro" },
    ...projects.flatMap((p): BookPage[] => [
      { kind: "sketch", slug: p.slug },
      { kind: "text", slug: p.slug },
    ]),
    { kind: "contact" },
    { kind: "colophon" },
    { kind: "back" },
  ];
}

export function toLeaves(pages: BookPage[]): Leaf[] {
  const leaves: Leaf[] = [];
  for (let i = 0; i < pages.length; i += 2) leaves.push({ front: pages[i], back: pages[i + 1] });
  return leaves;
}

/** How many leaves have been turned to the left when `page` is in view. */
export function turnedFor(page: number): number {
  return Math.ceil(page / 2);
}

export function clampPage(index: number, total: number): number {
  return Math.min(Math.max(index, 0), total - 1);
}

/** Next page in view: one page on a narrow screen, the next spread's left page on a wide one. */
export function nextPage(page: number, total: number, narrow: boolean): number {
  if (narrow) return clampPage(page + 1, total);
  return clampPage(2 * turnedFor(page) + 1, total);
}

export function prevPage(page: number, total: number, narrow: boolean): number {
  if (narrow) return clampPage(page - 1, total);
  const t = turnedFor(page) - 1;
  return t <= 0 ? 0 : clampPage(2 * t - 1, total);
}

export function pageLabel(index: number): string {
  return `${String(index + 1).padStart(2, "0")} //`;
}
