import { afterEach, describe, expect, test, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Book from "@/components/book/Book";
import BookPage from "@/app/book/page";
import { profile } from "@/content/profile";
import { ui } from "@/content/ui";

function mockMedia(matching: string[]) {
  window.matchMedia = vi.fn((query: string) => ({
    matches: matching.includes(query),
    media: query,
    onchange: null,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  })) as unknown as typeof window.matchMedia;
}

afterEach(() => {
  // @ts-expect-error reset between tests
  delete window.matchMedia;
});

describe("Book", () => {
  test("opens on the cover", () => {
    render(<Book />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(profile.name);
  });

  test("ArrowRight turns to the PrepNova spread", async () => {
    const user = userEvent.setup();
    render(<Book />);
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("heading", { level: 2, name: "PrepNova" })).toBeInTheDocument();
  });

  test("paging past the end stays on the last page with CV and contact", async () => {
    const user = userEvent.setup();
    const { container } = render(<Book />);
    for (let i = 0; i < 7; i++) await user.keyboard("{ArrowRight}");
    const hrefs = [...container.querySelectorAll("a")].map((a) => a.getAttribute("href"));
    expect(hrefs).toContain("/cv");
    expect(hrefs).toContain(`mailto:${profile.email}`);
    expect(screen.getByText("06 //")).toBeInTheDocument();
  });

  test("ArrowLeft on the cover does nothing", async () => {
    const user = userEvent.setup();
    render(<Book />);
    await user.keyboard("{ArrowLeft}");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(profile.name);
    expect(screen.getByText("01 //")).toBeInTheDocument();
  });

  test("next and previous buttons turn pages", async () => {
    const user = userEvent.setup();
    render(<Book />);
    await user.click(screen.getByRole("button", { name: ui.nextPage }));
    expect(screen.getByText("02 //")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: ui.prevPage }));
    expect(screen.getByText("01 //")).toBeInTheDocument();
  });

  test("on a narrow screen it offers the quick view instead", () => {
    mockMedia(["(max-width: 767px)"]);
    render(<Book />);
    expect(screen.getByRole("link", { name: ui.backToQuick })).toHaveAttribute("href", "/");
    expect(screen.queryByText("01 //")).toBeNull();
  });

  test("with reduced motion it turns off animation but still pages", async () => {
    mockMedia(["(prefers-reduced-motion: reduce)"]);
    const user = userEvent.setup();
    const { container } = render(<Book />);
    expect(container.querySelector("[data-book]")).toHaveAttribute("data-motion", "none");
    await user.keyboard("{ArrowRight}");
    expect(screen.getByText("02 //")).toBeInTheDocument();
  });
});

test("book page links back to the quick view outside the client book", () => {
  const { container } = render(<BookPage />);
  const links = screen.getAllByRole("link", { name: ui.backToQuick });
  const outside = links.filter((a) => !container.querySelector("[data-book]")?.contains(a));
  expect(outside.length).toBeGreaterThan(0);
  expect(outside[0]).toHaveAttribute("href", "/");
});
