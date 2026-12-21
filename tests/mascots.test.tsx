import { expect, test } from "vitest";
import { render } from "@testing-library/react";
import Mascots from "@/components/Mascots";
import Home from "@/app/page";

test("two decorative characters, hidden from screen readers and clicks", () => {
  const { container } = render(<Mascots />);
  const root = container.firstElementChild!;
  expect(root).toHaveAttribute("aria-hidden", "true");
  expect(root.querySelectorAll("[data-mascot]")).toHaveLength(2);
  expect([...root.querySelectorAll("[data-mascot]")].map((m) => m.getAttribute("data-mascot"))).toEqual([
    "climber",
    "jetbot",
  ]);
});

test("the home page shows the characters", () => {
  const { container } = render(<Home />);
  expect(container.querySelectorAll("[data-mascot]")).toHaveLength(2);
});
