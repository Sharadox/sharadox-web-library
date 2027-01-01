import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { DesignFont } from "@sharadox/sharadox-web-library/component/design-font";

afterEach(cleanup);

test("the four fonts, each with its token and a sample in it", () => {
  render(<DesignFont locale="en" />);
  expect(screen.getByRole("heading", { level: 1, name: "Fonts" })).toBeTruthy();
  const rows = [
    ["Geist Sans", "--font-family"],
    ["Geist Mono", "--monospace-font-family"],
    ["Geist Serif", "--serif-font-family"],
    ["Geist Pixel", "--pixel-font-family"],
  ];
  for (const [name, token] of rows) {
    const heading = screen.getByRole("heading", { level: 2, name });
    const section = heading.closest("section")!;
    expect(section.textContent).toContain(`var(${token})`);
    expect(section.querySelector<HTMLElement>("[data-design-font]")!.style.fontFamily).toBe(`var(${token})`);
  }
});
