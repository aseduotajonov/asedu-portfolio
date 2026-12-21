import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { RefObject } from "react";
import Tour from "@/components/tour/Tour";
import Home from "@/app/page";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { ui } from "@/content/ui";
import { toolbox } from "@/lib/toolbox";

// WebGL does not exist in jsdom: stand the scene in with a stub that shows what it was given.
vi.mock("@/components/desk/DeskScene", () => ({
  default: (props: { onPick: (id: string) => void; progress: RefObject<number> }) => (
    <div data-testid="scene" data-progress={props.progress.current}>
      <button type="button" onClick={() => props.onPick("reja")}>pick reja in 3D</button>
    </div>
  ),
}));

const IDS = ["intro", "prepnova", "shaxmat-polvon", "asha-market", "reja", "about", "contact"];
const LABELS = [ui.start, "PrepNova", "Shaxmat Polvon", "Asha Market", "Reja", ui.about, ui.contact];

const chapter = (container: HTMLElement, id: string) => {
  const el = container.querySelector<HTMLElement>(`section#${CSS.escape(id)}`);
  if (!el) throw new Error(`no chapter #${id}`);
  return el;
};

let scrollIntoView: ReturnType<typeof vi.fn>;

beforeEach(() => {
  scrollIntoView = vi.fn();
  Element.prototype.scrollIntoView = scrollIntoView as unknown as Element["scrollIntoView"];
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("Tour", () => {
  test("renders one section per stop, in order", () => {
    const { container } = render(<Tour />);
    expect([...container.querySelectorAll("section")].map((s) => s.id)).toEqual(IDS);
  });

  test("the intro carries the name as the page heading", () => {
    const { container } = render(<Tour />);
    expect(within(chapter(container, "intro")).getByRole("heading", { level: 1, name: profile.name })).toBeInTheDocument();
  });

  test("each project chapter has its name, problem and drawing", () => {
    const { container } = render(<Tour />);
    for (const p of projects) {
      const sec = within(chapter(container, p.slug));
      expect(sec.getByRole("heading", { level: 2, name: p.name })).toBeInTheDocument();
      expect(sec.getByText(p.problem)).toBeInTheDocument();
      expect(sec.getByRole("img", { name: `${ui.drawingOf} ${p.name}` })).toBeInTheDocument();
    }
    expect(within(chapter(container, "prepnova")).getByRole("link", { name: ui.liveSite })).toHaveAttribute(
      "href",
      "https://prepnova.uz",
    );
  });

  test("the about chapter has the profile, the toolbox and the recent work", () => {
    const { container } = render(<Tour />);
    const about = within(chapter(container, "about"));
    expect(about.getByText(profile.about)).toBeInTheDocument();
    const tools = about.getByRole("list", { name: ui.toolbox });
    const chips = within(tools).getAllByRole("listitem").map((li) => li.textContent);
    expect(chips).toEqual(toolbox(projects));
    const work = within(about.getByRole("list", { name: ui.recentWork }));
    for (const p of projects) expect(work.getByText(p.name)).toBeInTheDocument();
  });

  test("the contact chapter has mailto and Telegram links", () => {
    const { container } = render(<Tour />);
    const contact = within(chapter(container, "contact"));
    expect(contact.getByRole("link", { name: profile.email })).toHaveAttribute("href", `mailto:${profile.email}`);
    expect(contact.getByRole("link", { name: /Telegram/ })).toHaveAttribute("href", profile.telegram);
  });

  test("the chapters rail links every chapter and marks the first as current", () => {
    render(<Tour />);
    const rail = screen.getByRole("navigation", { name: ui.chapters });
    const links = within(rail).getAllByRole("link");
    expect(links.map((a) => a.getAttribute("href"))).toEqual(IDS.map((id) => `#${id}`));
    expect(links.map((a) => a.textContent)).toEqual(LABELS.map((l, i) => `0${i} ${l}`));
    expect(within(rail).getByRole("link", { name: "01 PrepNova" })).toHaveAttribute("href", "#prepnova");
    expect(links[0]).toHaveAttribute("aria-current", "step");
    for (const a of links.slice(1)) expect(a).not.toHaveAttribute("aria-current");
  });

  test("scrolling moves the current chapter and the scene's progress, holding on a tall card", async () => {
    // Page layout in pixels: a 1000px viewport; About is a tall card (2300px).
    const layout: Record<string, [top: number, height: number]> = {
      intro: [0, 1000],
      prepnova: [1000, 1300],
      "shaxmat-polvon": [2300, 1300],
      "asha-market": [3600, 1300],
      reja: [4900, 1300],
      about: [6200, 2300],
      contact: [8500, 1000],
    };
    const box = (el: HTMLElement) => layout[el.id] ?? [0, 0];
    vi.spyOn(HTMLElement.prototype, "offsetTop", "get").mockImplementation(function (this: HTMLElement) {
      return box(this)[0];
    });
    vi.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockImplementation(function (this: HTMLElement) {
      return box(this)[1];
    });
    vi.spyOn(window, "innerHeight", "get").mockReturnValue(1000);
    let scrollY = 0;
    vi.spyOn(window, "scrollY", "get").mockImplementation(() => scrollY);
    let frames: FrameRequestCallback[] = [];
    vi.spyOn(window, "requestAnimationFrame").mockImplementation((cb) => {
      frames.push(cb);
      return frames.length;
    });
    vi.spyOn(window, "cancelAnimationFrame").mockImplementation(() => {});
    const scrollTo = (y: number) =>
      act(() => {
        scrollY = y;
        window.dispatchEvent(new Event("scroll"));
        const run = frames;
        frames = [];
        for (const f of run) f(0);
      });

    render(<Tour />);
    const scene = await screen.findByTestId("scene");
    const links = within(screen.getByRole("navigation", { name: ui.chapters })).getAllByRole("link");
    const current = () => links.findIndex((a) => a.getAttribute("aria-current") === "step");

    await scrollTo(0);
    expect(current()).toBe(0);

    // Viewport centre 1650 = PrepNova's arrive point (top 1000 + 1300/2).
    await scrollTo(1150);
    expect(current()).toBe(1);
    expect(scene).toHaveAttribute("data-progress", "1");

    // About holds from 6850 (arrive) to 7850 (bottom 8500 - 650): reading its lower part keeps the camera there.
    await scrollTo(6350);
    expect(current()).toBe(5);
    expect(scene).toHaveAttribute("data-progress", "5");
    await scrollTo(7350);
    expect(current()).toBe(5);

    // Contact arrives at 9000; half way between 7850 and 9000 the camera is between stops.
    await scrollTo(7925);
    expect(current()).toBe(6);
    expect(Number(scene.getAttribute("data-progress"))).toBeCloseTo(5.5);
  });

  test("picking an object in the scene scrolls to its chapter", async () => {
    const user = userEvent.setup();
    const { container } = render(<Tour />);
    await user.click(await screen.findByRole("button", { name: "pick reja in 3D", hidden: true }));
    expect(scrollIntoView).toHaveBeenCalledTimes(1);
    expect(scrollIntoView.mock.contexts[0]).toBe(chapter(container, "reja"));
  });
});

test("Home shows Quick view and CV links and a no-script notice", () => {
  const { container } = render(<Home />);
  const hrefs = screen.getAllByRole("link").map((a) => a.getAttribute("href"));
  expect(hrefs).toEqual(expect.arrayContaining(["/quick", "/cv"]));
  expect(screen.getAllByRole("link", { name: ui.backToQuick }).length).toBeGreaterThan(0);
  expect(screen.getAllByRole("link", { name: ui.cv }).length).toBeGreaterThan(0);
  expect(container.querySelector("noscript")).not.toBeNull();
});
