import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { DesignOverview } from "@sharadox/sharadox-web-library/component/design-overview";
import { DESIGN_SOURCE } from "@sharadox/sharadox-web-library/content/design-source";

afterEach(cleanup);

test("the overview: what the design system is, its foundations, then every piece by group, each a link to its page", () => {
  render(<DesignOverview locale="en" />);
  expect(screen.getByRole("heading", { level: 1, name: "Design" })).toBeTruthy();
  expect(screen.getByText(/Everything here is live/)).toBeTruthy();
  const foundations = screen.getByRole("heading", { level: 2, name: "Foundations" }).closest("section")!;
  expect(
    within(foundations)
      .getAllByRole("link")
      .map((link) => link.getAttribute("href")),
  ).toEqual([
    "/en/documentation/design/color",
    "/en/documentation/design/font",
    "/en/documentation/design/icon",
    "/en/documentation/design/brand",
  ]);
  const layout = screen.getByRole("heading", { level: 2, name: "Layout" }).closest("section")!;
  expect(within(layout).getByRole("link", { name: "Screen Panel" }).getAttribute("href")).toBe(
    "/en/documentation/design/component/screen-panel",
  );
  const pieces = screen
    .getAllByRole("link")
    .map((link) => link.getAttribute("href")!)
    .filter((href) => href.startsWith("/en/documentation/design/component/"));
  expect(pieces).toHaveLength(Object.keys(DESIGN_SOURCE).length);
});

test("in Portuguese", () => {
  render(<DesignOverview locale="pt" />);
  expect(screen.getByRole("heading", { level: 2, name: "Fundamentos" })).toBeTruthy();
  expect(screen.getByRole("heading", { level: 2, name: "Controlos" })).toBeTruthy();
});
