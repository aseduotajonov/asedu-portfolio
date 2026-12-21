export type Status = "live" | "done" | "wip";

/** One labelled block of a project's blueprint drawing. */
export interface Part {
  id: string;
  label: string;
}

export interface Project {
  slug: string;
  name: string;
  status: Status;
  url?: string;
  repoUrl?: string;
  problem: string;
  built: string;
  /** Concrete things it does, from the project's own docs. */
  highlights: string[];
  stack: string[];
  parts: Part[];
  screens: string[];
  date: string;
  /** Absolute launch date, e.g. "December 2026". Never relative. */
  launched?: string;
}

export interface Profile {
  name: string;
  nick: string;
  role: string;
  email: string;
  telegram: string;
  github: string;
  about: string;
  teaching: string;
  howIWork: string;
  services: string[];
  interests: { name: string; why: string }[];
  elsewhere: { label: string; url: string }[];
  cvNote: string;
}
