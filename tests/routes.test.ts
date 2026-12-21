import { expect, test } from "vitest";
import sitemap from "@/app/sitemap";
import { SITE_URL } from "@/content/site";
import { projects } from "@/content/projects";

test("sitemap lists exactly the home, book and CV pages", () => {
  const paths = sitemap().map((e) => new URL(e.url).pathname);
  expect(paths).toEqual(["/", "/quick", "/cv"]);
  for (const e of sitemap()) expect(e.url.startsWith(SITE_URL)).toBe(true);
});

test("every project lists its stack", () => {
  for (const p of projects) expect(p.stack.length).toBeGreaterThan(0);
});
