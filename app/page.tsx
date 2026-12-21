import Link from "next/link";
import Book from "@/components/book/Book";
import Mascots from "@/components/Mascots";
import ThemeToggle from "@/components/ThemeToggle";
import { ui } from "@/content/ui";

export default function Home() {
  return (
    <main className="desk">
      <div className="desk-bar">
        <Link href="/quick" className="ink-link">{ui.backToQuick}</Link>
        <Link href="/cv" className="ink-link">{ui.cv}</Link>
        <ThemeToggle />
      </div>
      <noscript>
        <p className="desk-noscript">
          {ui.noJs} <a href="/quick">{ui.backToQuick}</a>
        </p>
      </noscript>
      <Book />
      <Mascots />
    </main>
  );
}
