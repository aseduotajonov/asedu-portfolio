import { profile } from './profile';
import { projects } from './projects';
import type { Status } from './types';

export type Lang = 'en' | 'uz';

export interface CvProject {
  name: string; status: Status; url?: string; line: string; bullets: string[]; tech: string[];
}
export interface SkillGroup { label: string; items: string[] }

export interface CvData {
  lang: Lang;
  labels: {
    about: string; projects: string; skills: string; how: string; experience: string; education: string;
    languages: string; contact: string; live: string; done: string; wip: string;
    download: string; home: string;
  };
  name: string; nick: string; role: string; summary: string;
  contacts: { label: string; href: string }[];
  projects: CvProject[]; skills: SkillGroup[]; how: string[];
  experience: string[]; education: string[]; languages: string[];
}

interface ProjectCopy { line: string; bullets: string[] }

interface Copy {
  labels: CvData['labels'];
  role: string;
  summary: string;
  projects: Record<string, ProjectCopy>;
  groups: string[];
  how: string[];
  experience: string[];
  education: string[];
  languages: string[];
}

// Technologies per project (language-neutral). Skills below may only use items listed here.
const tech: Record<string, string[]> = {
  prepnova: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Prisma', 'PostgreSQL', 'NextAuth', 'Cloudflare R2', 'Resend', 'Groq AI', 'Vercel'],
  'shaxmat-polvon': ['React', 'Vite', 'TypeScript', 'Tailwind CSS', 'chess.js', 'Node.js', 'PostgreSQL', 'Vercel'],
  'asha-market': ['Python', 'FastAPI', 'SQLite', 'Tailwind CSS'],
  reja: ['Kotlin', 'Jetpack Compose', 'Compose Desktop', 'Room', 'SQLite', 'Supabase'],
};

const skillItems: string[][] = [
  ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Vite'],
  ['Node.js', 'Python', 'FastAPI', 'Prisma', 'PostgreSQL', 'SQLite', 'Supabase'],
  ['Kotlin', 'Jetpack Compose', 'Compose Desktop', 'Room'],
  ['Vercel', 'Cloudflare R2', 'Resend', 'Groq AI', 'NextAuth'],
];

const copy: Record<Lang, Copy> = {
  en: {
    labels: {
      about: 'About', projects: 'Projects', skills: 'Technologies', how: 'How I work',
      experience: 'Experience', education: 'Education', languages: 'Languages', contact: 'Contact',
      live: 'Live', done: 'Completed', wip: 'In progress',
      download: 'Download PDF', home: 'Back to portfolio',
    },
    role: 'Developer, AI-assisted product builder',
    summary:
      'I build and ship web, desktop and mobile products with AI as my coding partner. I decide what to build and why, and I learn from real users.',
    projects: {
      prepnova: {
        line: 'IELTS platform with Listening and Reading tests, AI Writing assessment and mock exams. Launched in December 2026, ~15 users so far.',
        bullets: [
          "Progress tracking, a mistakes notebook and vocabulary, plus an Ask AI helper.",
          "Google sign-in, file storage, email and bot protection; deployed on Vercel. Source code is private.",
        ],
      },
      'shaxmat-polvon': {
        line: 'Chess trainer with 33 openings, spaced-repetition review and 1281 puzzles. Premium is requested through a Telegram bot.',
        bullets: [
          "1200+ variations and lessons; the puzzles come from Lichess.",
          "Spaced repetition (SM-2) schedules every opening for review.",
          "Available in 11 languages with Google sign-in; Premium is currently free for everyone.",
        ],
      },
      'asha-market': {
        line: 'Offline till, stock and credit ledger for small shops, with an owner dashboard and a Telegram bot. Built to be sold.',
        bullets: [
          "Runs on the shop's own computer, so it keeps working without internet.",
          "Completed on 2026-12-20; a public showcase with screenshots is on GitHub. Source code is private.",
        ],
      },
      reja: {
        line: 'Task and time planner for Android and Windows, built with Kotlin and Jetpack Compose.',
        bullets: [
          "Room and SQLite for local data, Supabase for the backend.",
          "Currently reworking the interface design.",
        ],
      },
    },
    groups: ['Web', 'Backend and data', 'Mobile and desktop', 'Cloud and services'],
    how: [
      'I decide what to build and why.',
      'I write code together with AI, which lets me move fast and ship real products.',
      'I deploy, watch how real users use it and keep improving.',
    ],
    experience: [],
    education: [
      'Tashkent State Transport University, Faculty of Logistics, Transport Systems Management.',
      'Front-end development course, 2023 to 2024: HTML, CSS, JavaScript, React, Tailwind CSS and Figma.',
    ],
    languages: ['Uzbek (native), English (IELTS 6.0).'],
  },
  uz: {
    labels: {
      about: 'Men haqimda', projects: 'Loyihalar', skills: 'Texnologiyalar', how: 'Qanday ishlayman',
      experience: 'Tajriba', education: "Ta'lim", languages: 'Tillar', contact: 'Aloqa',
      live: 'Jonli', done: 'Tugallangan', wip: 'Ishlanmoqda',
      download: 'PDF yuklab olish', home: 'Portfolio sahifasiga qaytish',
    },
    role: 'Dasturchi, AI bilan mahsulot quruvchi',
    summary:
      "Veb, kompyuter va mobil mahsulotlarni AI bilan birga yasayman va ishga tushiraman. Nimani va nima uchun qurishni o'zim hal qilaman, foydalanuvchilardan o'rganaman.",
    projects: {
      prepnova: {
        line: "IELTS platformasi: Listening va Reading testlari, Writing'ni AI baholashi va mock imtihonlar. 2026-yil dekabrda ishga tushgan, hozircha ~15 foydalanuvchi.",
        bullets: [
          "Natijalar kuzatuvi, xatolar daftari va lug'at, shuningdek Ask AI yordamchisi.",
          "Google orqali kirish, fayllar saqlash, email va botlardan himoya; Vercel'da joylashgan. Kod yopiq.",
        ],
      },
      'shaxmat-polvon': {
        line: "Shaxmat o'rgatuvchi ilova: 33 debyut, oraliq takrorlash va 1281 masala. Premium Telegram bot orqali so'raladi.",
        bullets: [
          "1200+ variant va darslar; masalalar Lichess'dan olingan.",
          "Oraliq takrorlash (SM-2) har bir debyutni takrorlash vaqtini belgilaydi.",
          "11 tilda, Google orqali kirish bilan; Premium hozircha hamma uchun bepul.",
        ],
      },
      'asha-market': {
        line: "Kichik do'konlar uchun internetsiz kassa, ombor va nasiya daftari; egasi paneli va Telegram bot bilan. Sotish uchun yasalgan.",
        bullets: [
          "Do'konning o'z kompyuterida ishlaydi, shuning uchun internetsiz ham to'xtamaydi.",
          "2026-yil 20-dekabrda tugallangan; GitHub'da skrinshotlar bilan ochiq namuna bor. Kod yopiq.",
        ],
      },
      reja: {
        line: "Android va Windows uchun vazifalar va vaqt rejalashtiruvchisi, Kotlin va Jetpack Compose'da.",
        bullets: [
          "Mahalliy ma'lumotlar uchun Room va SQLite, backend uchun Supabase.",
          "Hozir interfeys dizayni qayta ishlanmoqda.",
        ],
      },
    },
    groups: ['Veb', "Backend va ma'lumotlar", 'Mobil va kompyuter', 'Bulut va xizmatlar'],
    how: [
      "Nimani va nima uchun qurishni o'zim hal qilaman.",
      "Kodni AI bilan birga yozaman, shuning uchun tez ishlayman va haqiqiy mahsulotlarni ishga tushiraman.",
      "Joylayman, foydalanuvchilar qanday foydalanishini kuzataman va yaxshilab boraman.",
    ],
    experience: [],
    education: [
      "Toshkent davlat transport universiteti, Logistika fakulteti, Transport tizimlarini boshqarish yo'nalishi.",
      "Front-end dasturlash kursi, 2023-2024: HTML, CSS, JavaScript, React, Tailwind CSS va Figma.",
    ],
    languages: ["O'zbek tili (ona tili), ingliz tili (IELTS 6.0)."],
  },
};

export function buildCv(lang: Lang): CvData {
  const c = copy[lang];
  return {
    lang,
    labels: c.labels,
    name: profile.name,
    nick: profile.nick,
    role: c.role,
    summary: c.summary,
    contacts: [
      { label: profile.email, href: `mailto:${profile.email}` },
      { label: profile.telegram.replace('https://', ''), href: profile.telegram },
      { label: profile.github.replace('https://', ''), href: profile.github },
    ],
    projects: projects.map((p) => ({
      name: p.name,
      status: p.status,
      url: p.url ?? p.repoUrl,
      line: c.projects[p.slug].line,
      bullets: c.projects[p.slug].bullets,
      tech: tech[p.slug],
    })),
    skills: skillItems.map((items, i) => ({ label: c.groups[i], items })),
    how: c.how,
    experience: c.experience,
    education: c.education,
    languages: c.languages,
  };
}
