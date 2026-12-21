import type { Project } from "@/content/types";
import { ui } from "@/content/ui";

export type Vec3 = [number, number, number];

/** Where the camera stands and what it looks at. */
export interface View {
  eye: Vec3;
  target: Vec3;
}

export type DeskItemKind = "project" | "about" | "contact";

export interface DeskItem {
  id: string;
  kind: DeskItemKind;
  slug?: string;
  label: string;
  /** Centre of the object on the desk (desk top is y = 0). */
  at: Vec3;
  /** Close-up view used when the item is focused. */
  view: View;
}

/** The whole desk, seen from the doorway. */
export const OVERVIEW: View = { eye: [0, 2.1, 3.4], target: [0, 0.1, 0] };

/** Placement of each desk object, keyed by project slug or section id. */
const LAYOUT: Record<string, Pick<DeskItem, "at" | "view">> = {
  prepnova: { at: [0, 0.5, -0.5], view: { eye: [0, 0.62, 1.15], target: [0, 0.48, -0.5] } },
  "shaxmat-polvon": { at: [-1.25, 0.06, 0.2], view: { eye: [-1.25, 0.95, 1.0], target: [-1.25, 0.02, 0.15] } },
  "asha-market": { at: [1.3, 0.3, -0.25], view: { eye: [1.05, 0.62, 0.65], target: [1.3, 0.3, -0.25] } },
  reja: { at: [0.6, 0.17, 0.45], view: { eye: [0.62, 0.32, 1.02], target: [0.6, 0.17, 0.45] } },
  about: { at: [-0.35, 0.03, 0.5], view: { eye: [-0.35, 0.8, 1.05], target: [-0.35, 0.02, 0.45] } },
  contact: { at: [1.65, 0.01, 0.55], view: { eye: [1.55, 0.75, 1.15], target: [1.65, 0.01, 0.52] } },
};

export function deskItems(projects: Project[]): DeskItem[] {
  const items: DeskItem[] = projects
    .filter((p) => LAYOUT[p.slug])
    .map((p) => ({ id: p.slug, kind: "project", slug: p.slug, label: p.name, ...LAYOUT[p.slug] }));
  items.push({ id: "about", kind: "about", label: ui.about, ...LAYOUT.about });
  items.push({ id: "contact", kind: "contact", label: ui.contact, ...LAYOUT.contact });
  return items;
}

/** Next (dir 1) or previous (dir -1) item id, wrapping around. From nothing, start at an end. */
export function stepItem(items: DeskItem[], current: string | null, dir: 1 | -1): string {
  const i = current === null ? -1 : items.findIndex((it) => it.id === current);
  if (i < 0) return dir === 1 ? items[0].id : items[items.length - 1].id;
  return items[(i + dir + items.length) % items.length].id;
}

/**
 * Adjust a close-up so the object stays visible next to the panel.
 * Wide screens: the panel covers the right side, so the camera slides right and the object lands left of centre.
 * Phones: the screen is narrow, so the camera steps back to fit the object's width; the panel is a bottom
 * sheet, so the camera also aims lower and the object rises into the top half.
 * Shifts scale with the viewing distance so the object moves by about the same share of the screen.
 */
export function framedView(view: View, narrow: boolean): View {
  const [ex, ey, ez] = view.eye;
  const [tx, ty, tz] = view.target;
  const dist = Math.hypot(ex - tx, ey - ty, ez - tz);
  if (narrow) {
    const back = 1.7;
    return {
      eye: [tx + (ex - tx) * back, ty + (ey - ty) * back, tz + (ez - tz) * back],
      target: [tx, ty - 0.3 * dist, tz],
    };
  }
  const shift = 0.24 * dist;
  return { eye: [ex + shift, ey, ez], target: [tx + shift, ty, tz] };
}
