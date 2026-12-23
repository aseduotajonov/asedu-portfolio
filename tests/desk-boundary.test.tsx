import { describe, expect, test, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import DeskBoundary from "@/components/desk/DeskBoundary";
import { ui } from "@/content/ui";

function Broken(): never {
  throw new Error("Error creating WebGL context.");
}

describe("DeskBoundary", () => {
  test("shows the no-WebGL note instead of crashing when the scene throws", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    render(
      <DeskBoundary>
        <Broken />
      </DeskBoundary>,
    );
    expect(screen.getByText(ui.noWebgl)).toBeInTheDocument();
  });

  test("renders the scene when nothing fails", () => {
    render(
      <DeskBoundary>
        <p>scene</p>
      </DeskBoundary>,
    );
    expect(screen.getByText("scene")).toBeInTheDocument();
  });
});
