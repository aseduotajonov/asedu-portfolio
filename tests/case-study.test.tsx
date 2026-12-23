import { expect, test } from "vitest";
import { render, screen, within } from "@testing-library/react";
import QuickView from "@/components/QuickView";
import { caseStudies, caseStudyPath } from "@/content/case-studies";
import { prepnova } from "@/content/case-studies/prepnova";

test("the PrepNova case study follows the nine-section template and ends with an evidence panel", () => {
  const headings = prepnova.sections.map((s) => s.heading);
  for (let n = 1; n <= 9; n++) expect(headings.some((h) => h.startsWith(`${n}. `)), `section ${n}`).toBe(true);
  expect(headings.at(-1)).toBe("Evidence panel");
  expect(prepnova.sections.some((s) => s.diagram)).toBe(true);
});

test("case study copy makes no unverified or private claims", () => {
  const all = JSON.stringify(prepnova);
  expect(all).not.toMatch(/1100|1,100|markaz|t\.me\/|\d+%/i);
  expect(prepnova.measured).toMatch(/^\d{1,2} [A-Z][a-z]+ \d{4}$/);
});

test("the PrepNova card links to its case study", () => {
  render(<QuickView />);
  const cards = within(screen.getByTestId("projects")).getAllByRole("article");
  const hrefs = cards.map((c) => within(c).queryByRole("link", { name: "Case study" })?.getAttribute("href") ?? null);
  expect(hrefs[0]).toBe(caseStudyPath("prepnova"));
  expect(hrefs.filter(Boolean)).toHaveLength(Object.keys(caseStudies).length);
});
