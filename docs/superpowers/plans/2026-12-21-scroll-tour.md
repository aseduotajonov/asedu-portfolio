# Scroll Tour Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development to implement this plan task-by-task.

**Goal:** Turn the 3D desk home page into a scroll-driven tour: the page scrolls through chapters and the fixed 3D camera glides between desk objects.

**Architecture:** A pure model (`lib/tour.ts`) turns desk items into tour stops and maps a scroll progress number to a camera view. The scene (`components/desk/DeskScene.tsx`) reads progress from a React ref every frame (no re-render per scroll). The page (`components/tour/*`) renders real HTML chapters over the fixed canvas, measures them on scroll and writes the progress ref.

**Tech Stack:** Next.js 16.5 (App Router, `cacheComponents`), React 19.3 with React Compiler lint, three 0.187, @react-three/fiber 9.8, Tailwind 4, Vitest 5 + Testing Library (jsdom).

**Spec:** docs/superpowers/specs/2026-12-21-portfolio-design.md (section "O'zgarish 3")

## Global Constraints
- All site copy in English; no forbidden copy: `40+`, `7+ clients`, any percentage, `.apk` (tests/content.test.ts enforces).
- Never invent personal facts about Asilbek; use only `content/profile.ts` and `content/projects.ts`.
- No external network requests from the scene: no CDN fonts, HDRIs, models; no `@react-three/drei`.
- Quick view (`/quick`) and CV (`/cv`) links are always visible on `/`.
- `prefers-reduced-motion: reduce`: no camera easing (snap to nearest stop), no mascot motion, no smooth scroll, no CSS animations.
- Palette: night `#0b1524`, night ink `#e6eef8`, lamp `#ffd29a`, paper `#f6f8fc`, ink `#163457`, accent `#1f5fd1`, stamp `#b4362c`. Fonts: Barlow (body), Barlow Condensed (display), already loaded via next/font.
- React Compiler lint must pass (`npm run lint`): no setState synchronously in effects, no mutating hook return values, refs only in effects/handlers.
- Tests: `npm test` (Vitest). Run `npx vitest --clearCache` once if every file fails with "Vitest failed to find the current suite" (known first-run flake).
- Do not touch `docs/superpowers/cv-*`, `docs/superpowers/plans/2026-12-21-cv.md`, `docs/superpowers/specs/2026-12-21-cv-design.md`, `.claude/`. Stage files by explicit path only, never `git add -A` / `git add .`.
- Commit message trailer: `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`

## Review Focus
- Scrolling fast or jumping via a chapter link must never leave the camera between two stops once scrolling stops (progress is recomputed from layout, not accumulated).
- Window resize / phone rotation must re-measure chapter positions.
- With JavaScript off, every chapter's text and drawing is readable.
- Clicking a 3D object scrolls to its chapter; with reduced motion the scroll is instant.
- Phone width (390px): chapter cards do not hide the focused object entirely; the rail does not overlap the cards.

---

### Task 1: Tour model

**Files:**
- Create: `lib/tour.ts`
- Test: `tests/tour.test.ts`
- Modify: `lib/desk.ts` (remove `framedView`), `tests/desk.test.ts` (remove the `framedView` describe block)

**Interfaces:**
- Consumes: from `lib/desk.ts`: `View {eye: Vec3; target: Vec3}`, `Vec3`, `DeskItem {id, kind, slug?, label, at, view}`, `OVERVIEW`, `deskItems(projects)`.
- Produces:
  - `export type Side = "left" | "right"` (the side of the screen the chapter card sits on)
  - `export interface Stop { id: string; label: string; side: Side; view: View }`
  - `export const OVERVIEW_NARROW: View = { eye: [0, 3.3, 6.0], target: [0, 0.05, 0] }`
  - `export const INTRO_ID = "intro"`
  - `export function tourStops(items: DeskItem[]): Stop[]` — first stop `{ id: "intro", label: "Start", side: "left", view: OVERVIEW }`, then one stop per item in order, with `side` from this table: prepnova right, shaxmat-polvon right, asha-market left, reja left, about right, contact left (unknown ids: right).
  - `export function frameFor(view: View, side: Side, narrow: boolean): View` — wide: dist = |eye-target|, shift = 0.24*dist along x, positive when side is "right" (card on the right, object pushed left), negative when "left"; same shift on eye and target. Narrow (side ignored): eye = target + (eye-target)*1.7, target.y -= 0.3*dist. Never mutates input.
  - `export function stopView(stop: Stop, narrow: boolean): View` — intro: `narrow ? OVERVIEW_NARROW : OVERVIEW` (unframed); others: `frameFor(stop.view, stop.side, narrow)`.
  - `export function viewAt(stops: Stop[], progress: number, narrow: boolean): View` — clamp progress to [0, stops.length-1]; i = floor, f = progress - i; eased t = smoothstep(clamp01((f - 0.2) / 0.6)) where smoothstep(x)=x*x*(3-2x); lerp eye and target between stopView(i) and stopView(i+1) by t (i+1 clamped).
  - `export function progressFrom(anchors: number[], y: number): number` — anchors are ascending pixel positions of each chapter's centre; y is the viewport centre in page pixels. Returns 0 at or before anchors[0], length-1 at or after the last, and between anchors k and k+1 returns k + (y-anchors[k])/(anchors[k+1]-anchors[k]). Empty array → 0; a zero-length gap → k+1.

- [ ] **Step 1: Write failing tests** in `tests/tour.test.ts`:
  - `tourStops(deskItems(projects))` ids = `["intro","prepnova","shaxmat-polvon","asha-market","reja","about","contact"]`, sides = `["left","right","right","left","left","right","left"]`, labels of project stops = project names.
  - `frameFor` wide right: eye.x and target.x both increase by the same amount > 0, y/z unchanged; wide left: both decrease by the same amount; narrow: distance eye→target grows by factor 1.7 (toBeCloseTo), target.y lower; input unchanged after calls.
  - `stopView(intro, false)` equals OVERVIEW; `stopView(intro, true)` equals OVERVIEW_NARROW.
  - `viewAt(stops, 2, false)` equals `stopView(stops[2], false)`; `viewAt(stops, 2.1, false)` equals stop 2 (hold zone); `viewAt(stops, 2.9, false)` equals stop 3; `viewAt(stops, 2.5, false).eye` is the midpoint of stops 2 and 3 eyes (toBeCloseTo); `viewAt(stops, -5, false)` equals stop 0; `viewAt(stops, 99, false)` equals last stop.
  - `progressFrom([100, 300, 700], y)`: y=0 → 0; y=100 → 0; y=200 → 0.5; y=500 → 1.5; y=700 → 2; y=900 → 2; `progressFrom([], 50)` → 0; `progressFrom([100,100], 100)` → between 0 and 1 inclusive and finite.
- [ ] **Step 2: Run** `npx vitest run tests/tour.test.ts` — Expected: FAIL (module missing).
- [ ] **Step 3: Implement** `lib/tour.ts`; remove `framedView` from `lib/desk.ts` and its tests.
- [ ] **Step 4: Run** `npx vitest run tests/tour.test.ts tests/desk.test.ts` — Expected: PASS. Then `npx tsc --noEmit -p .` — Expected: errors only in `components/desk/DeskScene.tsx` (it still imports `framedView`; Task 2 rewrites it). To keep the tree compiling, in this task change DeskScene's import and its one call to use `frameFor(item.view, "right", narrow)` from `lib/tour` and `OVERVIEW_NARROW` from `lib/tour` (delete its local OVERVIEW_NARROW). Expected after that: tsc clean.
- [ ] **Step 5: Commit** `lib/tour.ts tests/tour.test.ts lib/desk.ts tests/desk.test.ts components/desk/DeskScene.tsx` — message `feat: tour model maps scroll progress to camera views`.

### Task 2: Scene follows scroll, lamp switch-on, richer room

**Files:**
- Modify: `components/desk/DeskScene.tsx`, `components/desk/objects.tsx`, `components/desk/textures.ts` (only if new painted textures are needed)
- No unit tests (WebGL); verified by `npx tsc --noEmit -p .`, `npm run lint`, `npm run build` and screenshots (Step 4).

**Interfaces:**
- Consumes: `lib/tour.ts` (`Stop`, `viewAt`, `stopView`), `lib/desk.ts` (`DeskItem`).
- Produces: `components/desk/DeskScene.tsx` default export with props exactly:
  ```ts
  export interface DeskSceneProps {
    items: DeskItem[];
    stops: Stop[];
    /** Scroll progress in stop units (0 = intro), written by the page on scroll and read every frame. */
    progress: React.RefObject<number>;
    hovered: string | null;
    onPick: (id: string) => void;
    onHover: (id: string | null) => void;
    narrow: boolean;
    reducedMotion: boolean;
  }
  ```
  (`focused` is removed; `onPick` no longer receives null; remove `onPointerMissed`.)

- [ ] **Step 1: Camera.** CameraRig reads `progress.current` each frame. Wide or narrow target view = `viewAt(stops, p, narrow)`; with `reducedMotion` use `stopView(stops[Math.round(p)], narrow)` and set the camera directly (k = 1). Otherwise ease the camera toward the target view with k = 1 - exp(-dt * 4). Keep the pointer parallax (eye.x += pointer.x*0.3, eye.y += pointer.y*0.15) only while p < 0.5 and not reduced motion. Keep fov 50 narrow / 40 wide. Because the page changes progress without re-rendering, the Canvas must use `frameloop="always"` even with reduced motion (cheap scene); remove the `"demand"` branch.
- [ ] **Step 2: Lamp switch-on.** On mount the lamp spot light intensity and bulb brightness ramp from 0 to full over 1.2 s starting 0.4 s after the first frame (ease-out), with a single short flicker near 0.5 s; with reduced motion, start at full. Implement inside `Lamp` with `useFrame` and refs (prop `reducedMotion` on Lamp).
- [ ] **Step 3: Room.** The overview screenshot is mostly black around the desk. Make the room read as a place without stealing focus: a tall window on the back wall left of centre with a cool moonlit sky texture (painted, a few stars and a pale moon) and a faint cool light from it onto the desk; a wall shelf on the right with a few book spines and a small plant; a dark rug under the desk; raise the hemisphere light a little. Keep the palette in Global Constraints; the desk objects must remain the brightest things. Keep total meshes reasonable (instanced or merged where many).
- [ ] **Step 4: Verify.** `npx tsc --noEmit -p .` clean; `npm run lint` exit 0; `npm test` green; `npm run build` exit 0. Screenshots: start `npx next start -p 3311` in background, then `node C:/Users/user/AppData/Local/Temp/claude/s/488072426112/scratchpad/shoot.mjs http://localhost:3311/ <out.png> 1440 900 wait` (the page is not yet scroll-driven in this task; the camera sits at stop 0 because the page does not write progress yet, so pass a temporary default: `progress` ref initial value 0). Save `t2-over.png` to the scratchpad and look at it; stop the server you started (by its PID) afterwards.
  - Note for this task: `components/desk/Desk.tsx` still passes the old props. Update Desk.tsx minimally so it compiles with the new props: create `const progress = useRef(0)`, pass `stops={tourStops(ITEMS)}` (module constant) and `progress`, drop `focused`, and make `onPick` set focused. Task 3 replaces Desk.tsx entirely.
- [ ] **Step 5: Commit** the modified files — message `feat: scene follows scroll progress; lamp switches on; fuller room`.

### Task 3: Scroll chapters page

**Files:**
- Create: `components/tour/Tour.tsx` (client: canvas layer, chapters, scroll tracking, rail), `components/tour/Chapter.tsx` (one section + card), `components/tour/sheets.tsx` (ProjectSheet, AboutSheet, ContactSheet, IntroSheet), `lib/toolbox.ts` (`toolbox(projects): string[]` and `timeline(projects): {slug, name, date, status}[]`)
- Modify: `app/page.tsx`, `app/globals.css` (replace the desk UI block: `.desk-*`, `.desk-panel`, `.panel-*` rules), `content/ui.ts`, `tests/content.test.ts` (required keys)
- Delete: `components/desk/Desk.tsx`, `components/desk/DeskPanel.tsx`, `tests/desk-ui.test.tsx`
- Test: `tests/tour-ui.test.tsx`, `tests/toolbox.test.ts`

**Interfaces:**
- Consumes: `lib/tour.ts` (`tourStops`, `progressFrom`, `Stop`, `INTRO_ID`), `lib/desk.ts` (`deskItems`), DeskScene props from Task 2, `components/Sketch.tsx` (`<Sketch project visible />`), `components/Stamp.tsx`, `lib/useMedia.ts` (`useMedia(query): boolean`), `content/profile.ts`, `content/projects.ts`.
- Produces: `/` page made of chapters with ids = stop ids.

- [ ] **Step 1: Failing tests.** `tests/toolbox.test.ts`: `toolbox(projects)` contains every stack entry of every project exactly once, keeps first-seen order; `timeline(projects)` is sorted by `date` descending and has one entry per project. `tests/tour-ui.test.tsx` (mock `@/components/desk/DeskScene` with a stub that renders a button calling `onPick("reja")` and exposes `data-progress={props.progress.current}`; stub `window.scrollTo`/`Element.prototype.scrollIntoView` with `vi.fn()`):
  - renders a `section` per stop with ids `intro, prepnova, shaxmat-polvon, asha-market, reja, about, contact`;
  - intro has an `h1` with `profile.name`;
  - each project chapter has an `h2` with the project name, its problem text and its drawing (`role="img"` named `Drawing of <name>`); PrepNova chapter has a link "Live site" → https://prepnova.uz;
  - the about chapter shows `profile.about`, a list containing every `toolbox(projects)` entry, and the timeline with every project name;
  - the contact chapter has mailto and Telegram links;
  - a navigation landmark named "Chapters" has links `#intro … #contact` with the chapter labels; the first has `aria-current="step"` initially;
  - clicking the stub's 3D pick button calls `scrollIntoView` on `#reja`;
  - `Home` shows Quick view (`/quick`) and CV (`/cv`) links and contains a `noscript`.
- [ ] **Step 2: Run** `npx vitest run tests/toolbox.test.ts tests/tour-ui.test.tsx` — Expected: FAIL (modules missing).
- [ ] **Step 3: Implement.**
  - Layout: `main.tour` with a fixed full-screen canvas layer (`aria-hidden="true"`, `next/dynamic` `ssr:false` import of DeskScene with a quiet loading line) under scrolling content. Fixed top-right Quick view + CV links. Each chapter `section` is at least `100svh` tall (project chapters `130svh` so the camera holds), card max-width 30rem, placed at the left or right per `stop.side` (wide), full width at the bottom on ≤767px with the card's top edge no higher than 45svh.
  - Intro chapter: `h1` name in Barlow Condensed clamp(3.5rem, 9vw, 8rem), role, `profile.about`, a "Scroll to walk the desk" cue (hidden for reduced motion is not needed; it is text), and a Quick view link. No card background on the intro — text sits on the night scene with a soft text-shadow.
  - Project card content = previous DeskPanel ProjectSheet (stamp, launched, sketch, problem, built, stack, links); the sketch gets `visible` when the chapter first enters the viewport (IntersectionObserver, threshold 0.35; if IntersectionObserver is undefined, visible immediately). Add `<noscript><style>` in Tour forcing `.sketch .ink{stroke-dashoffset:0}`, balloons/render visible, so drawings show without JS.
  - About card: about, teaching, how I work, services, "Tools I've shipped with" (toolbox chips), "Recent work" (timeline: name, status label via `statusLabel`, date), CV link.
  - Contact card: lead line, email/Telegram/GitHub links, CV and Quick view buttons.
  - Scroll tracking in Tour: a ref `progress` (number). On mount, on `scroll` (passive) and on `resize`, schedule one rAF that measures every section centre (`offsetTop + offsetHeight/2`) and sets `progress.current = progressFrom(anchors, scrollY + innerHeight/2)`; set the active chapter state only when `Math.round(progress)` changes (rail `aria-current="step"`). Clean up listeners and pending rAF.
  - Rail: `nav aria-label="Chapters"` fixed on the right edge (wide): an `ol` of anchor links with labels from stops (intro label "Start"); active one in lamp colour. ≤767px: hide the list, show a 3px top progress bar (width from progress) instead.
  - 3D pick → `document.getElementById(id)?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" })`. Hovered id highlights its rail link.
  - `html { scroll-behavior: smooth }` only under `prefers-reduced-motion: no-preference`.
  - ui strings to add: `chapters: "Chapters"`, `start: "Start"`, `scrollCue: "Scroll to walk the desk"`, `toolbox: "Tools I've shipped with"`, `recentWork: "Recent work"`. Remove unused desk strings (`onTheDesk`, `backToDesk`, `deskHint`) and update `tests/content.test.ts` required keys to include the new ones instead.
- [ ] **Step 4: Run** `npm test`, `npm run lint`, `npx tsc --noEmit -p .`, `npm run build` — Expected: all pass. Screenshots at 1440×900 and 390×844 (intro, and after scrolling to PrepNova: add a `scroll` step to shoot.mjs if needed: `window.scrollTo(0, document.getElementById('prepnova').offsetTop)` then wait 1500 ms). Look at them; fix overlap or contrast problems you see.
- [ ] **Step 5: Commit** all files of this task by explicit path (and `git rm` for the deleted ones) — message `feat: scroll-driven chapters over the 3D desk`.
