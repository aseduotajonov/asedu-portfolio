import type { CaseStudy } from "./types";
import { prepnova } from "./prepnova";

/** Case studies by project slug. A project card links to its case study when one exists. */
export const caseStudies: Record<string, CaseStudy> = {
  [prepnova.slug]: prepnova,
};

export function caseStudyPath(slug: string) {
  return `/projects/${slug}`;
}
