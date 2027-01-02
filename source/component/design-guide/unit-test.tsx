import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { DesignGuide } from "@sharadox/sharadox-web-library/component/design-guide";

afterEach(cleanup);

test("the design system's guide: its title and what it is, then the library's own guide", () => {
  render(<DesignGuide locale="en" />);
  expect(screen.getByRole("heading", { level: 1, name: "Guide" })).toBeTruthy();
  expect(screen.getByRole("heading", { level: 2, name: "Set up" })).toBeTruthy();
  expect(screen.getByRole("heading", { level: 2, name: "One source of truth, cascading" })).toBeTruthy();
});
