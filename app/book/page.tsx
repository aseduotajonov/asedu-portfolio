import type { Metadata } from "next";
import Link from "next/link";
import Book from "@/components/book/Book";
import ThemeToggle from "@/components/ThemeToggle";
import { profile } from "@/content/profile";
import { ui } from "@/content/ui";

export const metadata: Metadata = {
  title: `Blueprint book, ${profile.name}`,
};

export default function BookPage() {
  return (
    <main className="sheet mx-auto w-full max-w-6xl break-words px-5 py-6 sm:px-10 sm:py-10">
      <div className="mb-8 flex justify-between gap-4 text-sm">
        <Link href="/" className="ink-link">{ui.backToQuick}</Link>
        <ThemeToggle />
      </div>
      <Book />
    </main>
  );
}
