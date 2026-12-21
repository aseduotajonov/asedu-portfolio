import type { Project, Status } from "@/content/types";

/** Every tool from every project's stack, once each, in the order they first appear. */
export function toolbox(projects: Project[]): string[] {
  return [...new Set(projects.flatMap((p) => p.stack))];
}

export interface TimelineEntry {
  slug: string;
  name: string;
  date: string;
  status: Status;
}

/** One entry per project, newest first (dates are "YYYY-MM", so text order is date order). */
export function timeline(projects: Project[]): TimelineEntry[] {
  return projects
    .map(({ slug, name, date, status }) => ({ slug, name, date, status }))
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October",
  "November", "December"];

/** "2026-12" → "December 2026"; anything else is shown as it is. */
export function monthLabel(date: string): string {
  const m = /^(\d{4})-(\d{2})$/.exec(date);
  const month = m ? MONTHS[Number(m[2]) - 1] : undefined;
  return m && month ? `${month} ${m[1]}` : date;
}
