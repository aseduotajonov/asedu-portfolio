import { afterEach, describe, expect, test, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Book from "@/components/book/Book";
import Home from "@/app/page";
import { profile } from "@/content/profile";
import { ui } from "@/content/ui";

function mockMedia(matching: string[]) {
  window.matchMedia = vi.fn((query: string) => ({
    matches: matching.includes(query), media: query, onchange: null,
    addEventListener: () => {}, removeEventListener: () => {}, addListener: () => {}, removeListener: () => {},
    dispatchEvent: () => false,
  })) as unknown as typeof window.matchMedia;
}

afterEach(() => {
  // @ts-expect-error reset between tests
  delete window.matchMedia;
});

const root = (c: HTMLElement) => c.querySelector("[data-book]")!;

describe("Book", () => {
  test("starts closed on the cover with the name and a quick view link", () => {
    const { container } = render(<Book />);
    expect(root(container)).toHaveAttribute("data-page", "0");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(profile.name);
    expect(screen.getAllByRole("link", { name: ui.backToQuick })[0]).toHaveAttribute("href", "/quick");
  });

  test("ArrowRight opens the cover, then turns a whole spread", async () => {
    const user = userEvent.setup();
    const { container } = render(<Book />);
    await user.keyboard("{ArrowRight}");
    expect(root(container)).toHaveAttribute("data-page", "1");
    expect(container.querySelector('[data-leaf="0"]')).toHaveAttribute("data-turned", "true");
    await user.keyboard("{ArrowRight}");
    expect(root(container)).toHaveAttribute("data-page", "3");
    expect(screen.getByRole("status")).toHaveTextContent("PrepNova");
  });

  test("turning past the back cover stays there; ArrowLeft on the cover does nothing", async () => {
    const user = userEvent.setup();
    const { container } = render(<Book />);
    await user.keyboard("{ArrowLeft}");
    expect(root(container)).toHaveAttribute("data-page", "0");
    for (let i = 0; i < 12; i++) await user.keyboard("{ArrowRight}");
    expect(root(container)).toHaveAttribute("data-page", "13");
    expect(root(container)).toHaveAttribute("data-state", "closed-back");
  });

  test("arrow keys with a modifier are left to the browser", () => {
    const { container } = render(<Book />);
    fireEvent.keyDown(window, { key: "ArrowRight", altKey: true });
    fireEvent.keyDown(window, { key: "ArrowRight", ctrlKey: true });
    expect(root(container)).toHaveAttribute("data-page", "0");
  });

  test("clicking a contents entry turns to that project", async () => {
    const user = userEvent.setup();
    const { container } = render(<Book />);
    await user.keyboard("{ArrowRight}");
    await user.click(screen.getByRole("button", { name: /Shaxmat Polvon/ }));
    expect(root(container)).toHaveAttribute("data-page", "5");
  });

  test("next and previous buttons turn pages and are disabled at the ends", async () => {
    const user = userEvent.setup();
    const { container } = render(<Book />);
    expect(screen.getByRole("button", { name: ui.prevPage })).toBeDisabled();
    await user.click(screen.getByRole("button", { name: ui.nextPage }));
    expect(root(container)).toHaveAttribute("data-page", "1");
    await user.click(screen.getByRole("button", { name: ui.prevPage }));
    expect(root(container)).toHaveAttribute("data-page", "0");
  });

  test("a mostly vertical swipe does not turn the page; a sideways one does", () => {
    const { container } = render(<Book />);
    const el = root(container);
    fireEvent.touchStart(el, { touches: [{ clientX: 300, clientY: 100 }] });
    fireEvent.touchEnd(el, { changedTouches: [{ clientX: 240, clientY: 300 }] });
    expect(el).toHaveAttribute("data-page", "0");
    fireEvent.touchStart(el, { touches: [{ clientX: 300, clientY: 100 }] });
    fireEvent.touchEnd(el, { changedTouches: [{ clientX: 200, clientY: 110 }] });
    expect(el).toHaveAttribute("data-page", "1");
  });

  test("on a narrow screen it moves one page at a time", async () => {
    mockMedia(["(max-width: 767px)"]);
    const user = userEvent.setup();
    const { container } = render(<Book />);
    await user.keyboard("{ArrowRight}{ArrowRight}");
    expect(root(container)).toHaveAttribute("data-page", "2");
  });

  test("reduced motion switches the turn animation off", async () => {
    mockMedia(["(prefers-reduced-motion: reduce)"]);
    const user = userEvent.setup();
    const { container } = render(<Book />);
    expect(root(container)).toHaveAttribute("data-motion", "none");
    await user.keyboard("{ArrowRight}");
    expect(root(container)).toHaveAttribute("data-page", "1");
  });
});

test("home page is the book and keeps a no-JS way to the quick view", () => {
  const { container } = render(<Home />);
  expect(container.querySelector("[data-book]")).not.toBeNull();
  expect(container.querySelector("noscript")).not.toBeNull();
});
