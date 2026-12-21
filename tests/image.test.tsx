import { expect, test } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import ProjectImage from "@/components/ProjectImage";

test("with no src it draws a placeholder with the alt text", () => {
  const { container } = render(<ProjectImage alt="PrepNova home page" />);
  expect(container.querySelector("img")).toBeNull();
  expect(screen.getByRole("img", { name: "PrepNova home page" })).toBeInTheDocument();
});

test("a broken image swaps to the placeholder", () => {
  const { container } = render(<ProjectImage src="/missing.png" alt="Till screen" />);
  fireEvent.error(container.querySelector("img")!);
  expect(container.querySelector("img")).toBeNull();
  expect(screen.getByRole("img", { name: "Till screen" })).toBeInTheDocument();
});

test("with a src it shows the image", () => {
  const { container } = render(<ProjectImage src="/screens/a.png" alt="Till screen" />);
  const img = container.querySelector("img")!;
  expect(img).toHaveAttribute("src", "/screens/a.png");
  expect(img).toHaveAttribute("alt", "Till screen");
});
