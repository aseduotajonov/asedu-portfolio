import type { Status } from "@/content/types";
import { statusLabel } from "@/lib/status";

/** Rubber-stamp title block for the corner of a book page. */
export default function Stamp({ title, status, date }: { title: string; status: Status; date: string }) {
  return (
    <div className="stamp" data-status={status}>
      <span className="stamp-title">{title}</span>
      <span className="stamp-status">{statusLabel(status)}</span>
      <span className="stamp-date">{date}</span>
    </div>
  );
}
