import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { DesignColor } from "@sharadox/sharadox-web-library/component/design-color";
import { INTERFACE } from "@sharadox/sharadox-web-library/content/interface";

afterEach(cleanup);

test("every color of the interface, each a filled swatch in that color, named, following the chosen color style", () => {
  render(<DesignColor locale="en" />);
  expect(screen.getByRole("heading", { level: 1, name: "Colors" })).toBeTruthy();
  for (const name of Object.keys(INTERFACE.colors)) {
    const swatch = document.querySelector(`[data-design-color="${name}"]`)!;
    expect(swatch.getAttribute("data-variant")).toBe("filled");
    expect(swatch.getAttribute("data-color")).toBe(name);
    expect(swatch.textContent).toContain(name);
  }
});
