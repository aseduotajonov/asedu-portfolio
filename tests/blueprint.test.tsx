import { describe, expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import BlueprintDiagram from "@/components/book/BlueprintDiagram";
import Stamp from "@/components/book/Stamp";
import { projects } from "@/content/projects";
import { ui } from "@/content/ui";

const prep = projects[0];

describe("BlueprintDiagram", () => {
  test("starts assembled with no callouts", () => {
    render(<BlueprintDiagram project={prep} />);
    for (const part of prep.parts) expect(screen.queryByText(part.label)).toBeNull();
  });

  test("take-apart button shows every callout, and again hides them", async () => {
    const user = userEvent.setup();
    render(<BlueprintDiagram project={prep} />);
    const button = screen.getByRole("button", { name: ui.explode });
    await user.click(button);
    for (const part of prep.parts) expect(screen.getByText(part.label)).toBeInTheDocument();
    await user.click(button);
    for (const part of prep.parts) expect(screen.queryByText(part.label)).toBeNull();
  });

  test("one part button reveals only its own callout", async () => {
    const user = userEvent.setup();
    render(<BlueprintDiagram project={prep} />);
    const second = screen.getByRole("button", { name: `${ui.part} 2` });
    expect(second).toHaveAttribute("aria-expanded", "false");
    await user.click(second);
    expect(second).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText(prep.parts[1].label)).toBeInTheDocument();
    expect(screen.queryByText(prep.parts[0].label)).toBeNull();
  });
});

test("Stamp shows title, status and date", () => {
  render(<Stamp title="PrepNova" status="live" date="2026-12" />);
  expect(screen.getByText("PrepNova")).toBeInTheDocument();
  expect(screen.getByText(ui.statusLive)).toBeInTheDocument();
  expect(screen.getByText("2026-12")).toBeInTheDocument();
});
