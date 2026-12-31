// @vitest-environment happy-dom
import { readFileSync } from "node:fs";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { Section } from "@sharadox/sharadox-web-library/component/section";

afterEach(cleanup);

const stylesheet = readFileSync(`${process.cwd()}/source/component/section/index.module.scss`, "utf8");

test("the default padding has no specificity, so a section's own class wins whatever order the stylesheets load in", () => {
  expect(stylesheet).toMatch(/:where\(\.padded\) \{\n {2}padding:/);
  expect(stylesheet).not.toMatch(/^\.padded \{/m);
});

test("a section named by its heading is a region with that name; without one it stays unnamed", () => {
  render(
    <Section id="named" labelledBy="named-heading">
      <h2 id="named-heading">Every Field</h2>
    </Section>,
  );
  expect(screen.getByRole("region", { name: "Every Field" }).id).toBe("named");
  cleanup();
  const { container } = render(<Section>Text</Section>);
  expect(container.querySelector("section")!.hasAttribute("aria-labelledby")).toBe(false);
});

test("in the one layout it runs edge to edge between the column's lines (full bleed); first, its top line is the header's", () => {
  const { container } = render(<Section>Text</Section>);
  expect(container.querySelector("section")!.hasAttribute("data-full-bleed")).toBe(true);
  // First in the content, it starts on the header's line: its own top line and top crosses would double it.
  expect(stylesheet).toMatch(
    /\[data-content\] > \.section:first-child > :is\(\.line, \[data-cross\^="top"\]\) \{\n {2}display: none;/,
  );
});
