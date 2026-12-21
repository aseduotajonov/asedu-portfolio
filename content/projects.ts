import type { Project } from "./types";

export const projects: Project[] = [
  {
    slug: "prepnova",
    name: "PrepNova",
    status: "live",
    url: "https://prepnova.uz",
    problem:
      "IELTS students in Uzbekistan practise with scattered PDFs and get no quick feedback on their writing.",
    built:
      "A full IELTS practice platform: 1100+ Listening and Reading tests, AI scoring for Writing, an Ask AI helper, mock exams, progress tracking, a mistakes notebook and a vocabulary list. A separate centers module (markaz.prepnova.uz) lets learning centers run mock exams and grade them.",
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind 4", "Prisma", "PostgreSQL (Neon)", "NextAuth (Google)",
      "Cloudflare R2", "Resend", "Groq AI", "Turnstile", "Telegram bot", "Vercel"],
    parts: [
      { id: "web", label: "Web app: tests, mock exams, progress" },
      { id: "db", label: "Database: PostgreSQL on Neon via Prisma" },
      { id: "ai", label: "AI: Writing scoring and Ask AI (Groq)" },
      { id: "auth", label: "Sign-in: Google via NextAuth" },
      { id: "bot", label: "Telegram bot and email (Resend)" },
    ],
    screens: [],
    date: "2026-12",
    launched: "December 2026",
  },
  {
    slug: "shaxmat-polvon",
    name: "Shaxmat Polvon",
    status: "live",
    url: "https://shaxmat-nine-kappa.vercel.app",
    problem: "Chess players forget opening lines a week after learning them.",
    built:
      "An opening trainer with 33 openings and 1200+ lines, spaced repetition (SM-2), 1281 puzzles from Lichess, lessons and 11 languages. Premium is requested through a Telegram bot and is free for everyone while the app is new.",
    stack: ["React 19", "Vite", "TypeScript", "Tailwind 4", "chess.js", "Node API (Vercel serverless)", "Neon",
      "Google sign-in", "Telegram bot"],
    parts: [
      { id: "web", label: "Web app: board, openings, puzzles" },
      { id: "srs", label: "Spaced repetition (SM-2) scheduler" },
      { id: "api", label: "Serverless API and Neon database" },
      { id: "auth", label: "Sign-in: Google" },
      { id: "bot", label: "Telegram bot for Premium" },
    ],
    screens: [],
    date: "2026-12",
  },
  {
    slug: "asha-market",
    name: "Asha Market",
    status: "done",
    repoUrl: "https://github.com/aseduotajonov/asha-market-showcase",
    problem:
      "Small shops still track sales in notebooks: stock is never exact, debts get lost and the owner cannot see what each cashier sold.",
    built:
      "A point-of-sale, stock and customer-debt system that runs offline on the shop's own computer. Cashiers sell by barcode; the owner sees profit, stock value, staff sales and debts, and can get reports from a Telegram bot. Built for sale, so the code is private.",
    stack: ["Python", "FastAPI", "SQLite", "Tailwind"],
    parts: [
      { id: "pos", label: "Till: barcode, cash, card, debt" },
      { id: "admin", label: "Owner panel: profit, stock, staff" },
      { id: "db", label: "Local SQLite database, works offline" },
      { id: "bot", label: "Optional Telegram reports bot" },
    ],
    screens: [
      "/screens/asha-market/kassa-light.png",
      "/screens/asha-market/admin-boshqaruv-light.png",
      "/screens/asha-market/admin-ombor-light.png",
    ],
    date: "2026-12",
  },
  {
    slug: "reja",
    name: "Reja",
    status: "wip",
    problem: "Plans live in too many places, and phone and computer never agree.",
    built:
      "A task and time planner for Android and Windows that keeps both in sync. Tasks are stored on the device first and synced through Supabase.",
    stack: ["Kotlin", "Jetpack Compose", "Compose Desktop", "Room", "SQLite", "Supabase"],
    parts: [
      { id: "android", label: "Android app (Compose, Room)" },
      { id: "desktop", label: "Windows app (Compose Desktop)" },
      { id: "sync", label: "Sync and sign-in: Supabase" },
    ],
    screens: [],
    date: "2026-12",
  },
];
