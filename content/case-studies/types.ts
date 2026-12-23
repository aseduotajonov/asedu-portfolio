/** One section of a project case study. Every number in it carries its date and method. */
export interface CaseStudySection {
  id: string;
  heading: string;
  paragraphs?: string[];
  /** Bullets with an optional bold lead-in. */
  bullets?: { lead?: string; text: string }[];
  /** Numbered steps with a bold lead-in. */
  steps?: { lead: string; text: string }[];
  table?: { head: string[]; rows: string[][] };
  /** Paragraphs shown after the list or table. */
  after?: string[];
  /** Shows the architecture drawing at the top of the section. */
  diagram?: boolean;
}

export interface CaseStudy {
  slug: string;
  title: string;
  summary: string;
  status: string;
  /** Absolute date the numbers were measured, e.g. "23 December 2026". */
  measured: string;
  sections: CaseStudySection[];
}
