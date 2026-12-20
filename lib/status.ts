import type { Status } from "@/content/types";
import { ui } from "@/content/ui";

export function statusLabel(status: Status): string {
  return { live: ui.statusLive, done: ui.statusDone, wip: ui.statusWip }[status];
}
