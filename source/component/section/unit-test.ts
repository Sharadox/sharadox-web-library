import { readFileSync } from "node:fs";
import { expect, test } from "vitest";

const stylesheet = readFileSync(`${process.cwd()}/source/component/section/index.module.scss`, "utf8");

test("the default padding has no specificity, so a section's own class wins whatever order the stylesheets load in", () => {
  expect(stylesheet).toMatch(/:where\(\.padded\) \{\n {2}padding:/);
  expect(stylesheet).not.toMatch(/^\.padded \{/m);
});
