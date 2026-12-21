import { expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
import Sketch from "@/components/Sketch";
import { projects } from "@/content/projects";
import { ui } from "@/content/ui";

test.each(projects.map((p) => [p.name, p] as const))("%s sketch has a drawing and a numbered parts legend", (_n, p) => {
  const { container } = render(<Sketch project={p} visible />);
  expect(screen.getByRole("img", { name: `${ui.drawingOf} ${p.name}` })).toBeInTheDocument();
  const items = [...container.querySelectorAll("ol li")].map((li) => li.textContent);
  expect(items).toEqual(p.parts.map((part, i) => `${i + 1}${part.label}`));
  expect(container.querySelectorAll("svg .balloon")).toHaveLength(p.parts.length);
});

test("the screenshot is revealed over the drawing only when the project has one", () => {
  const asha = projects.find((p) => p.slug === "asha-market")!;
  const prep = projects.find((p) => p.slug === "prepnova")!;
  const a = render(<Sketch project={asha} visible />);
  expect(a.container.querySelector("img")).toHaveAttribute("src", asha.screens[0]);
  a.unmount();
  const b = render(<Sketch project={{ ...prep, screens: [] }} visible />);
  expect(b.container.querySelector("img")).toBeNull();
});

test("drawing animates only once visible", () => {
  const p = projects[0];
  const { container, rerender } = render(<Sketch project={p} visible={false} />);
  expect(container.firstElementChild).toHaveAttribute("data-visible", "false");
  rerender(<Sketch project={p} visible />);
  expect(container.firstElementChild).toHaveAttribute("data-visible", "true");
});
