import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { SiteOutline } from "@sharadox/sharadox-web-library/component/site-outline";

beforeEach(() => {
  vi.stubGlobal("matchMedia", () => ({ matches: true, addEventListener: () => {}, removeEventListener: () => {} }));
  vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => callback(0));
  document.body.innerHTML = '<main><h2 id="one">One</h2><h3 id="two">Two</h3><h4 id="three">Three</h4></main>';
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

test("On This Page, with the page's headings", () => {
  render(<SiteOutline locale="en" />);
  const outline = screen.getByRole("navigation", { name: "On This Page" });
  expect(
    within(outline)
      .getAllByRole("link")
      .map((each) => each.getAttribute("href")),
  ).toEqual(["#one", "#two"]);
});

test("given headings or a selector, in Portuguese", () => {
  const { unmount } = render(<SiteOutline locale="pt" items={[{ id: "one", label: "Um", level: 2 }]} />);
  expect(
    within(screen.getByRole("navigation", { name: "Nesta Página" })).getByRole("link", { name: "Um" }),
  ).toBeTruthy();
  unmount();
  render(<SiteOutline locale="pt" selector="main h4" />);
  expect(within(screen.getByRole("navigation", { name: "Nesta Página" })).getAllByRole("link")).toHaveLength(1);
});
