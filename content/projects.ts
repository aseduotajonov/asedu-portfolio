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
    highlights: [
      "1100+ Listening and Reading tests, with timed mock exams that follow the real IELTS format.",
      "Writing is scored by AI against the exam criteria, with feedback the student can act on.",
      "A mistakes notebook, a vocabulary list and progress tracking bring students back to what they got wrong.",
      "PrepNova Centers (markaz.prepnova.uz): students join a learning centre with a code and sit Listening, Reading and Writing; teachers grade Writing and export results as CSV; an admin creates centres, teachers and join codes.",
      "Sign-in with Google, Telegram bot and email notices, bot protection on forms, files stored on Cloudflare R2.",
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind 4", "Prisma", "PostgreSQL (Neon)", "NextAuth (Google)",
      "Cloudflare R2", "Resend", "Groq AI", "Turnstile", "Telegram bot", "Vercel"],
    parts: [
      { id: "web", label: "Web app: tests, mock exams, progress" },
      { id: "db", label: "Database: PostgreSQL on Neon via Prisma" },
      { id: "ai", label: "AI: Writing scoring and Ask AI (Groq)" },
      { id: "auth", label: "Sign-in: Google via NextAuth" },
      { id: "bot", label: "Telegram bot and email (Resend)" },
    ],
    screens: ["/screens/prepnova/home.png",
      "/screens/prepnova/dashboard.png",
      "/screens/prepnova/writing.png",
      "/screens/prepnova/vocabulary.png",
      "/screens/prepnova/reading.png",],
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
      "An opening trainer with 33 openings and over 3,000 lines, spaced repetition (SM-2), 1281 puzzles from Lichess, lessons and 11 languages. Premium is requested through a Telegram bot and is free for everyone while the app is new.",
    highlights: [
      "33 openings and over 3,000 lines to learn, each drilled on a spaced-repetition schedule (SM-2) so it comes back just before you would forget it.",
      "1281 puzzles taken from Lichess, plus short lessons.",
      "Available in 11 languages.",
      "Premium is requested through a Telegram bot and is free for everyone while the app is new.",
    ],
    stack: ["React 19", "Vite", "TypeScript", "Tailwind 4", "chess.js", "Node API (Vercel serverless)", "Neon",
      "Google sign-in", "Telegram bot"],
    parts: [
      { id: "web", label: "Web app: board, openings, puzzles" },
      { id: "srs", label: "Spaced repetition (SM-2) scheduler" },
      { id: "api", label: "Serverless API and Neon database" },
      { id: "auth", label: "Sign-in: Google" },
      { id: "bot", label: "Telegram bot for Premium" },
    ],
    screens: ["/screens/shaxmat-polvon/home.jpg", "/screens/shaxmat-polvon/tree.png"],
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
    highlights: [
      "Cashiers sell by barcode scanner or name search and take cash (with change calculator), card, Payme or debt; receipts print on the spot.",
      "Low stock shows yellow, sold-out items stand apart, and cashiers never see cost or profit.",
      "The owner sees today's takings and net profit, stock value, charts, sales history, staff sales and a debt book with part payments; stock exports to Excel.",
      "An optional Telegram bot sends reports, staff results and stock levels to the owner's phone.",
      "Fully offline: fonts, icons and charts ship inside the app. Random first-run admin password, roles checked on the server, limits on password attempts, automatic daily backups for 14 days and 64 automated tests.",
      "Delivered as a ZIP with Python included: unpack, click one file, start selling in a minute.",
    ],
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
    highlights: [
      "One Android app and one Windows app, written in Kotlin with Jetpack Compose.",
      "Tasks are saved on the device first, so the planner works offline.",
      "Models, statistics and sync live in one shared module that both apps use.",
      "Sync and sign-in run through Supabase, so phone and computer show the same plan.",
      "Unit tests for the shared logic and both apps; device tests run on a separate emulator.",
    ],
    stack: ["Kotlin", "Jetpack Compose", "Compose Desktop", "Room", "SQLite", "Supabase"],
    parts: [
      { id: "android", label: "Android app (Compose, Room)" },
      { id: "desktop", label: "Windows app (Compose Desktop)" },
      { id: "sync", label: "Sync and sign-in: Supabase" },
    ],
    screens: ["/screens/reja/focus.png", "/screens/reja/focus-session.png", "/screens/reja/calendar.png"],
    date: "2026-12",
  },
];
