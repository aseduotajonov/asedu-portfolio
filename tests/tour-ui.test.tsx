import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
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
    expect(links.map((a) => a.textContent)).toEqual(LABELS.map((l) => expect.stringContaining(l)));
    expect(links[0]).toHaveAttribute("aria-current", "step");
    for (const a of links.slice(1)) expect(a).not.toHaveAttribute("aria-current");
  });

  test("the scene starts at progress 0", async () => {
    render(<Tour />);
    expect(await screen.findByTestId("scene")).toHaveAttribute("data-progress", "0");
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
