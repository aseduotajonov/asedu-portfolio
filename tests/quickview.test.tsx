import { describe, expect, test } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { projects } from "@/content/projects";
import QuickView from "@/components/QuickView";
import { ui } from "@/content/ui";

describe("QuickView", () => {
  test("shows the name", () => {
    render(<QuickView />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Asilbek Otajonov");
  });

  test("puts the two live sites before the project list", () => {
    render(<QuickView />);
    const hero = screen.getByTestId("hero-links");
    const links = within(hero).getAllByRole("link").map((a) => a.getAttribute("href"));
    expect(links).toEqual(["https://prepnova.uz", "https://shaxmat-nine-kappa.vercel.app"]);
    const list = screen.getByTestId("projects");
    expect(hero.compareDocumentPosition(list) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  test("lists four projects, each with a status", () => {
    render(<QuickView />);
    const cards = within(screen.getByTestId("projects")).getAllByRole("article");
    expect(cards).toHaveLength(4);
    const statuses = cards.map((c) => within(c).getByTestId("status").textContent);
    expect(statuses).toEqual([ui.statusLive, ui.statusLive, ui.statusDone, ui.statusWip]);
  });

  test("has email, Telegram, book and CV links", () => {
    const { container } = render(<QuickView />);
    const hrefs = [...container.querySelectorAll("a")].map((a) => a.getAttribute("href"));
    expect(hrefs).toContain("mailto:aseducoder@gmail.com");
    expect(hrefs).toContain("https://t.me/Asilbek_Otajonov");
    expect(hrefs).toContain("/");
    expect(hrefs).toContain("/cv");
  });

  test("never links to an APK", () => {
    const { container } = render(<QuickView />);
    const hrefs = [...container.querySelectorAll("a")].map((a) => a.getAttribute("href") ?? "");
    expect(hrefs.some((h) => h.endsWith(".apk"))).toBe(false);
  });

  test("wraps long text and has no fixed wide widths", () => {
    const { container } = render(<QuickView />);
    expect(container.querySelector("main")?.className).toContain("break-words");
    const classes = [...container.querySelectorAll("[class]")].map((e) => e.getAttribute("class")!);
    expect(classes.some((c) => /(^|\s)(min-)?w-\[\d{3,}px\]/.test(c))).toBe(false);
  });
});

test("shows each project's first screenshot, or a placeholder when it has none", () => {
  const { container } = render(<QuickView />);
  const imgs = [...container.querySelectorAll("[data-testid=projects] img")];
  expect(imgs.map((i) => i.getAttribute("src"))).toEqual(projects.flatMap((p) => (p.screens[0] ? [p.screens[0]] : [])));
  expect(container.querySelectorAll("[data-testid=projects] [role=img]")).toHaveLength(
    projects.filter((p) => !p.screens[0]).length,
  );
});
