import { describe, expect, test, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Desk from "@/components/desk/Desk";
import Home from "@/app/page";
import { profile } from "@/content/profile";
import { ui } from "@/content/ui";

// WebGL does not exist in jsdom: stand the scene in with a stub that shows what it was given.
vi.mock("@/components/desk/DeskScene", () => ({
  default: (props: { focused: string | null; onPick: (id: string) => void }) => (
    <div data-testid="scene" data-focused={props.focused ?? ""}>
      <button type="button" onClick={() => props.onPick("reja")}>pick reja in 3D</button>
    </div>
  ),
}));

const itemBar = () => screen.getByRole("navigation", { name: ui.onTheDesk });
const itemButton = (name: string) => within(itemBar()).getByRole("button", { name });

describe("Desk", () => {
  test("lists every desk item as a button", () => {
    render(<Desk />);
    const names = within(itemBar()).getAllByRole("button").map((b) => b.textContent);
    expect(names).toEqual(["PrepNova", "Shaxmat Polvon", "Asha Market", "Reja", ui.about, ui.contact]);
  });

  test("starts with nothing focused and no panel", async () => {
    render(<Desk />);
    expect(await screen.findByTestId("scene")).toHaveAttribute("data-focused", "");
    expect(screen.queryByRole("region")).not.toBeInTheDocument();
  });

  test("choosing a project opens its panel with the drawing and tells the scene", async () => {
    const user = userEvent.setup();
    render(<Desk />);
    await user.click(itemButton("PrepNova"));
    const panel = screen.getByRole("region", { name: "PrepNova" });
    expect(within(panel).getByRole("heading", { name: "PrepNova" })).toBeInTheDocument();
    expect(within(panel).getByRole("img", { name: `${ui.drawingOf} PrepNova` })).toBeInTheDocument();
    expect(within(panel).getByRole("link", { name: ui.liveSite })).toHaveAttribute("href", "https://prepnova.uz");
    expect(itemButton("PrepNova")).toHaveAttribute("aria-pressed", "true");
    expect(await screen.findByTestId("scene")).toHaveAttribute("data-focused", "prepnova");
  });

  test("picking an object in the scene opens the same panel", async () => {
    const user = userEvent.setup();
    render(<Desk />);
    await user.click(await screen.findByRole("button", { name: "pick reja in 3D" }));
    expect(screen.getByRole("region", { name: "Reja" })).toBeInTheDocument();
  });

  test("Escape closes the panel and returns focus to the item button", async () => {
    const user = userEvent.setup();
    render(<Desk />);
    await user.click(itemButton("Asha Market"));
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("region")).not.toBeInTheDocument();
    expect(itemButton("Asha Market")).toHaveFocus();
  });

  test("the back button closes the panel too", async () => {
    const user = userEvent.setup();
    render(<Desk />);
    await user.click(itemButton("Reja"));
    await user.click(screen.getByRole("button", { name: ui.backToDesk }));
    expect(screen.queryByRole("region")).not.toBeInTheDocument();
  });

  test("arrow keys walk through the items and wrap", async () => {
    const user = userEvent.setup();
    render(<Desk />);
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("region", { name: "PrepNova" })).toBeInTheDocument();
    await user.keyboard("{ArrowLeft}");
    expect(screen.getByRole("region", { name: ui.contact })).toBeInTheDocument();
  });

  test("arrow keys with a modifier are left to the browser", async () => {
    const user = userEvent.setup();
    render(<Desk />);
    await user.keyboard("{Alt>}{ArrowRight}{/Alt}");
    expect(screen.queryByRole("region")).not.toBeInTheDocument();
  });

  test("the contact panel has email and Telegram links", async () => {
    const user = userEvent.setup();
    render(<Desk />);
    await user.click(itemButton(ui.contact));
    const panel = screen.getByRole("region", { name: ui.contact });
    expect(within(panel).getByRole("link", { name: profile.email })).toHaveAttribute("href", `mailto:${profile.email}`);
    expect(within(panel).getByRole("link", { name: /Telegram/ })).toHaveAttribute("href", profile.telegram);
  });

  test("the about panel shows the profile text", async () => {
    const user = userEvent.setup();
    render(<Desk />);
    await user.click(itemButton(ui.about));
    expect(within(screen.getByRole("region", { name: ui.about })).getByText(profile.about)).toBeInTheDocument();
  });
});

test("Home shows the name, Quick view and CV links, and a no-script notice", () => {
  const { container } = render(<Home />);
  expect(screen.getByRole("heading", { level: 1, name: profile.name })).toBeInTheDocument();
  const hrefs = screen.getAllByRole("link").map((a) => a.getAttribute("href"));
  expect(hrefs).toEqual(expect.arrayContaining(["/quick", "/cv"]));
  expect(container.querySelector("noscript")).not.toBeNull();
});
