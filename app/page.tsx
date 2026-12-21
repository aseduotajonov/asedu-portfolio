import Link from "next/link";
import Desk from "@/components/desk/Desk";
import { profile } from "@/content/profile";
import { ui } from "@/content/ui";

export default function Home() {
  return (
    <main className="desk">
      <header className="desk-head">
        <div className="desk-title">
          <h1>{profile.name}</h1>
          <p>{profile.role}</p>
        </div>
        <div className="desk-links">
          <Link href="/quick" className="desk-link">{ui.backToQuick}</Link>
          <Link href="/cv" className="desk-link">{ui.cv}</Link>
        </div>
      </header>
      <noscript>
        <p className="desk-noscript">
          {ui.noJs} <a href="/quick">{ui.backToQuick}</a>
        </p>
      </noscript>
      <Desk />
    </main>
  );
}
