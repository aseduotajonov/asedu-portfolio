import { expect, test } from "vitest";
import { render } from "@testing-library/react";
import QuickPage from "@/app/quick/page";
import nextConfig from "@/next.config";

test("quick view lives at /quick and links back to the book at /", () => {
  const { container } = render(<QuickPage />);
  const hrefs = [...container.querySelectorAll("a")].map((a) => a.getAttribute("href"));
  expect(hrefs).toContain("/");
  expect(hrefs).not.toContain("/book");
});

test("old /book address redirects to the book on /", async () => {
  const redirects = await nextConfig.redirects!();
  expect(redirects).toContainEqual({ source: "/book", destination: "/", permanent: true });
});
