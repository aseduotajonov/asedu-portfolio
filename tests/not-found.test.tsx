import { expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
import NotFound from "@/app/not-found";
import { ui } from "@/content/ui";

test("not-found page links home", () => {
  render(<NotFound />);
  const link = screen.getByRole("link", { name: ui.notFoundHome });
  expect(link).toHaveAttribute("href", "/");
});
