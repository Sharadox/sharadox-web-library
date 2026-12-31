import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { ServiceIndex } from "@sharadox/sharadox-web-library/component/service-index";

afterEach(cleanup);

test("its shortcuts, in a navigation running edge to edge between the column's lines in the one layout (full bleed)", () => {
  render(<ServiceIndex locale="en" />);
  const navigation = screen.getByRole("navigation");
  expect(navigation.hasAttribute("data-full-bleed")).toBe(true);
  expect(navigation.querySelectorAll("a").length).toBeGreaterThan(0);
});
