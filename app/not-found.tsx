import Link from "next/link";
import { ui } from "@/content/ui";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-start justify-center gap-4 px-6">
      <p className="font-mono text-sm opacity-70">404 //</p>
      <h1 className="text-2xl font-semibold">{ui.notFoundTitle}</h1>
      <Link href="/" className="underline underline-offset-4">
        {ui.notFoundHome}
      </Link>
    </main>
  );
}
