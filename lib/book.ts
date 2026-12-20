import type { Project } from "@/content/types";

export type BookPage = { kind: "cover" } | { kind: "spread"; slug: string } | { kind: "about" };

export function buildPages(projects: Project[]): BookPage[] {
  return [
    { kind: "cover" },
    ...projects.map((p): BookPage => ({ kind: "spread", slug: p.slug })),
    { kind: "about" },
  ];
}

export function pageLabel(index: number): string {
  return `${String(index + 1).padStart(2, "0")} //`;
}

export function clampPage(index: number, total: number): number {
  return Math.min(Math.max(index, 0), total - 1);
}
