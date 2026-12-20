# Asilbek (Asedu) Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** English-only developer portfolio: a main "Quick view" page and an optional "Blueprint Book" view.

**Architecture:** Next.js App Router, statically generated pages at `/`, `/book`, `/cv`. All copy and project data live in `content/`; Quick view and Book both read from it. Book logic (page list, numbering) is pure functions; the UI sits on top.

**Tech Stack:** Next.js (App Router) + TypeScript + Tailwind, Vitest + @testing-library/react (jsdom), SVG drawings. Free Vercel URL.

**Spec:** `D:\Portfolio\docs\superpowers\specs\2026-12-21-portfolio-design.md`

## Global Constraints

- Site language: English only (user decision 2026-12-21). No locale routes, no language switcher.
- Name: "Asilbek Otajonov", nickname "Asedu". Contact: `aseducoder@gmail.com`, Telegram `https://t.me/Asilbek_Otajonov`, GitHub `https://github.com/aseduotajonov`.
- Live links: `https://prepnova.uz`, `https://shaxmat-nine-kappa.vercel.app`. Asha Market public repo: `https://github.com/aseduotajonov/asha-market-showcase`.
- Project order: PrepNova, Shaxmat Polvon, Asha Market, Reja. Statuses: PrepNova and Shaxmat = `live`, Asha Market = `done`, Reja = `wip`.
- Forbidden: percentage skill bars; "40+ projects" / "7+ clients" copy; PrepNova user count; a Reja APK download link; any direct URL ending in a "Page not found" for a real route.
- All copy lives in `content/` only; no hard-coded copy in components.
- No spend (free Vercel). Deploy only after the user explicitly allows it.
- Read the relevant page in `node_modules/next/dist/docs/` before writing Next.js code.
- Every commit message ends with: `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`.

## Review Focus

1. `/book` and `/cv` opened directly render, not 404 (Task 7, 9).
2. An unknown path (`/xyz`) shows a friendly page with a link home (Task 2).
3. With `prefers-reduced-motion`, page-turn animation is off but paging still works (Task 7).
4. Narrow screen (<768px) or no JS: `/book` shows a "Quick view" link/content instead of an unusable book (Task 7).
5. Missing screenshot, or a 360px-wide screen with long text: no broken image, no horizontal scroll (Task 3, 8).

## File Structure

- `content/types.ts`, `content/projects.ts`, `content/profile.ts`, `content/ui.ts`.
- `lib/book.ts`: `buildPages`, `pageLabel`, `clampPage`.
- `app/layout.tsx`, `app/page.tsx`, `app/not-found.tsx`, `app/book/page.tsx`, `app/cv/page.tsx`, `app/sitemap.ts`.
- `components/`: `QuickView.tsx`, `ProjectCard.tsx`, `ProjectImage.tsx`, `ThemeToggle.tsx`, `CvPage.tsx`, `book/Book.tsx`, `book/Cover.tsx`, `book/Spread.tsx`, `book/BlueprintDiagram.tsx`, `book/Stamp.tsx`.
- `tests/`: one `*.test.ts(x)` per module. `public/screens/`: screenshots.

---

### Task 1: Scaffold and test setup

**Files:** Create: Next.js project in `D:\Portfolio` root (keep `docs/`), `vitest.config.ts`, `tests/smoke.test.ts`.

**Interfaces:** Produces: `npm test` (vitest run), `npm run build`, `npm run lint`.

- [ ] **Step 1:** `git init`; run `create-next-app@latest` (TypeScript, Tailwind, App Router, ESLint, no `src/`, alias `@/*`) in the existing folder (use a temp folder and move files if it refuses because `docs/` exists). `docs/` must survive.
- [ ] **Step 2:** Install `vitest`, `@vitejs/plugin-react`, `jsdom`, `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`; `vitest.config.ts` (jsdom, alias `@`); `"test": "vitest run"` in `package.json`.
- [ ] **Step 3: Test** `tests/smoke.test.ts`: `expect(1 + 1).toBe(2)`. Run `npm test`. Expected: PASS.
- [ ] **Step 4:** `npm run build` succeeds. **Step 5: Commit** `chore: scaffold Next.js, Tailwind, Vitest`.

### Task 2: Content model, data, not-found

**Files:** Create: `content/types.ts`, `content/projects.ts`, `content/profile.ts`, `content/ui.ts`, `app/not-found.tsx`, `tests/content.test.ts`, `tests/not-found.test.tsx`.

**Interfaces:** Produces:
```ts
type Status = 'live' | 'done' | 'wip';
interface Part { id: string; label: string }
interface Project { slug: string; name: string; status: Status; url?: string; repoUrl?: string;
  problem: string; built: string; stack: string[]; parts: Part[]; screens: string[]; date: string }
interface Profile { name: string; nick: string; role: string; email: string; telegram: string; github: string;
  about: string; teaching: string; howIWork: string; services: string[]; cvNote: string }
export const projects: Project[]; export const profile: Profile; export const ui: Record<string, string>;
```
`ui` keys: `openBook`, `backToQuick`, `liveSite`, `statusLive`, `statusDone`, `statusWip`, `launched`, `cv`, `printCv`, `contact`, `about`, `howIWork`, `notFoundTitle`, `notFoundHome`, `explode`.

- [ ] **Step 1: Failing tests:** `projects.map(p => p.slug)` equals `['prepnova','shaxmat-polvon','asha-market','reja']`; statuses `['live','live','done','wip']`; live projects have an `https://` `url`; Reja has no `url` and no `repoUrl`; each project has `problem`, `built` non-empty and at least 3 `parts`; joined copy never matches `/40\+|7\+ clients|\d+%|\.apk/i`; `profile.email === 'aseducoder@gmail.com'`, `profile.telegram === 'https://t.me/Asilbek_Otajonov'`; every `ui` value non-empty. `not-found` renders a link with `href="/"` and the `notFoundHome` text.
- [ ] **Step 2:** Run `npm test` -> FAIL.
- [ ] **Step 3:** Fill data from the spec "Kontent" section, written in concise factual English. PrepNova `built` mentions the centers module (markaz.prepnova.uz); its "launched about a week ago" status goes in `ui.launched`, with no user count. `howIWork` follows the spec draft (I decide what to build and why; AI helps me write code fast; I ship, test, learn from users). Implement `app/not-found.tsx`.
- [ ] **Step 4:** PASS. **Step 5: Commit** `feat: content model, data, not-found`.

### Task 3: Quick view page

**Files:** Create: `components/QuickView.tsx`, `components/ProjectCard.tsx`, `components/ThemeToggle.tsx`, `tests/quickview.test.tsx`. Modify: `app/page.tsx`, `app/globals.css`.

**Interfaces:** Consumes: `projects`, `profile`, `ui`. Produces: `<QuickView />`, `<ProjectCard project />`, `<ThemeToggle />` (`'use client'`, `localStorage` key `theme`).

- [ ] **Step 1: Failing tests:** `Asilbek Otajonov` is shown; two primary buttons with `https://prepnova.uz` and `https://shaxmat-nine-kappa.vercel.app` appear before the project list; 4 `article` cards each with a status label; `mailto:aseducoder@gmail.com` and `https://t.me/Asilbek_Otajonov` links; a link `href="/book"`; the Reja card has no link ending in `.apk`; root has no fixed `width`/`min-width` classes that cause horizontal scroll at 360px, and long text uses `break-words`.
- [ ] **Step 2:** FAIL. **Step 3:** Implement: clean, minimal, light/dark via `prefers-color-scheme` plus `ThemeToggle`, mobile-friendly, still background. Section order: hero, two live buttons, projects, about (with the maths-teaching line), how I work, contact, CV link.
- [ ] **Step 4:** PASS. **Step 5: Commit** `feat: quick view page`.

### Task 4: CV page

**Files:** Create: `app/cv/page.tsx`, `components/CvPage.tsx`, `tests/cv.test.tsx`. Modify: `app/globals.css` (`@media print`).

**Interfaces:** Produces: `<CvPage />` (a `'use client'` button calls `window.print()`).

- [ ] **Step 1: Failing tests:** shows name, role, the 4 project names and contact links; button click calls `window.print` (mocked); shows `profile.cvNote` (not hard-coded).
- [ ] **Step 2:** FAIL. **Step 3:** Implement; nav and buttons hidden in print (`print:hidden`). **Step 4:** PASS. **Step 5: Commit** `feat: printable CV page`.

### Task 5: Book model (pure logic)

**Files:** Create: `lib/book.ts`, `tests/book.test.ts`.

**Interfaces:** Consumes: `Project`. Produces:
```ts
type BookPage = { kind: 'cover' } | { kind: 'spread'; slug: string } | { kind: 'about' };
buildPages(projects: Project[]): BookPage[]   // cover, one spread per project, about
pageLabel(index: number): string              // 0 -> "01 //", 9 -> "10 //"
clampPage(index: number, total: number): number
```

- [ ] **Step 1: Failing tests:** `buildPages(projects)` has length 6, first is `cover`, last is `about`, middle ones are `spread` in project order; `pageLabel(0)==='01 //'`, `pageLabel(9)==='10 //'`; `clampPage(-1,6)===0`, `clampPage(99,6)===5`, `clampPage(3,6)===3`.
- [ ] **Step 2:** FAIL. **Step 3:** Implement. **Step 4:** PASS. **Step 5: Commit** `feat: book page model`.

### Task 6: Blueprint diagram and stamp

**Files:** Create: `components/book/BlueprintDiagram.tsx`, `components/book/Stamp.tsx`, `tests/blueprint.test.tsx`.

**Interfaces:** Consumes: `Project`, `Part`. Produces: `<BlueprintDiagram project />` (`'use client'`; each part is a `button`, click toggles `aria-expanded` and shows a callout line plus its `label`; an "explode" button opens/closes all); `<Stamp title status date />`.

- [ ] **Step 1: Failing tests:** initially no callout labels shown; clicking "explode" shows every `parts[].label`; clicking it again hides them; a single part button reveals only its own label; `Stamp` shows project name, status text and date.
- [ ] **Step 2:** FAIL. **Step 3:** Implement (SVG: outer frame plus `parts.length` blocks, each with a callout line; colours from CSS variables). **Step 4:** PASS. **Step 5: Commit** `feat: blueprint diagram and stamp`.

### Task 7: Book UI and navigation

**Files:** Create: `components/book/Book.tsx`, `components/book/Cover.tsx`, `components/book/Spread.tsx`, `app/book/page.tsx`, `tests/book-ui.test.tsx`. Modify: `app/globals.css` (static blue grid paper).

**Interfaces:** Consumes: `buildPages`, `pageLabel`, `clampPage`, `BlueprintDiagram`, `Stamp`, `projects`, `profile`. Produces: `<Book />` (`'use client'`; state: current index; navigation: arrow buttons, `ArrowLeft`/`ArrowRight` keys, horizontal swipe >= 50px; an always-visible `backToQuick` link to `/`; page number via `pageLabel`).

- [ ] **Step 1: Failing tests:** starts on the cover (name and stamp visible); `ArrowRight` shows the PrepNova spread; pressing it 7 times ends on the last page (`about`, CV link and contact visible); `ArrowLeft` on the first page changes nothing; when `matchMedia('(max-width: 767px)')` matches, `Book` shows a link to `/` with "Quick view" copy instead of the book; when `matchMedia('(prefers-reduced-motion: reduce)')` matches, the root has `data-motion="none"` and paging still works; `app/book/page.tsx` server-renders the `backToQuick` link so it shows without JS.
- [ ] **Step 2:** FAIL. **Step 3:** Implement; stamp and page number in the corner; animation only via CSS `transition`, disabled under `data-motion="none"`. **Step 4:** PASS. **Step 5: Commit** `feat: blueprint book view`.

### Task 8: Images and placeholders

**Files:** Create: `components/ProjectImage.tsx`, `public/screens/asha-market/`, `tests/image.test.tsx`. Modify: `ProjectCard.tsx`, `Spread.tsx`, `content/projects.ts` (`screens`).

**Interfaces:** Produces: `<ProjectImage src?: string alt: string />` (no `src`, or load error, renders a blueprint-style placeholder).

- [ ] **Step 1: Failing tests:** no `src` renders `role="img"` placeholder with the `alt`; firing `onError` on the `img` swaps in the placeholder; with `src` it renders `img` with `alt`.
- [ ] **Step 2:** FAIL. **Step 3:** Implement. Download 3 screenshots from `gh api repos/aseduotajonov/asha-market-showcase/contents/screens` (kassa-light, admin-boshqaruv-light, admin-ombor-light) into `public/screens/asha-market/`. The other three projects keep `screens: []` (placeholder) until the user supplies images. **Step 4:** PASS. **Step 5: Commit** `feat: project images with placeholder`.

### Task 9: SEO and final check

**Files:** Modify: `app/layout.tsx` (metadata, `<html lang="en">`, OG), Create: `app/sitemap.ts`, `tests/routes.test.ts`.

**Interfaces:** Produces: site `metadata` (title, description) and a sitemap listing `/`, `/book`, `/cv`.

- [ ] **Step 1: Failing test:** the sitemap returns exactly those three paths; every `Project.stack` is non-empty.
- [ ] **Step 2:** FAIL. **Step 3:** Implement. **Step 4:** `npm test`, `npm run lint`, `npm run build` all pass; the build output lists `/`, `/book`, `/cv` as static; run `npm run start` and check by eye at 360px, 768px and 1280px: no horizontal scroll, cover shows, paging works, "Quick view" returns home, `/book` and `/cv` open directly.
- [ ] **Step 5: Commit** `feat: metadata and sitemap`. Deploy to Vercel is not part of this plan; it follows once the user allows it (suggested name `asedu`).

## Self-Review

- Spec coverage: 30-second goal (Task 3), book (5-7), English-only (Global Constraints), free hosting (9), content (2, 3), "How I work" (2, 3), CV (4), anti-goals (Review Focus, forbidden-copy test in Task 2), open items (placeholders: Task 8).
- Type consistency: `Project`, `Part`, `Profile`, `BookPage`, `buildPages`, `pageLabel`, `clampPage` use the same names in every task.
- Proportion: tasks carry signatures, tests and fixed values only; no function bodies.
