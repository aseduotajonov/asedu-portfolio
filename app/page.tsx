import Link from "next/link";
import Tour from "@/components/tour/Tour";
import { ui } from "@/content/ui";

export default function Home() {
  return (
    <main className="tour">
      <div className="tour-links">
        <Link href="/quick" className="night-button">
          {ui.backToQuick}
        </Link>
        <Link href="/cv" className="night-button">
          {ui.cv}
        </Link>
      </div>
      <noscript>
        <p className="tour-noscript">
          {ui.noJs} <a href="/quick">{ui.backToQuick}</a>
        </p>
      </noscript>
      <Tour />
    </main>
  );
}
