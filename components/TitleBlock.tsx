import { profile } from "@/content/profile";
import { ui } from "@/content/ui";

/** Engineering drawing title block: who drew the sheet, what it is, when. */
export default function TitleBlock({ className = "" }: { className?: string }) {
  return (
    <table className={`title-block text-sm ${className}`} aria-label={ui.sheetTitle}>
      <tbody>
        <tr><th scope="row">{ui.sheetDrawnBy}</th><td>{profile.nick}</td></tr>
        <tr><th scope="row">{ui.sheetTitle}</th><td>{ui.sheetTitleValue}</td></tr>
        <tr><th scope="row">{ui.sheetDate}</th><td>{ui.sheetDateValue}</td></tr>
      </tbody>
    </table>
  );
}
