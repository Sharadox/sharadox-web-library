import { readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "vitest";

test("each column's sticky heading follows the header: right under it while it shows, at the top while it hides", () => {
  const sheet = readFileSync(join(process.cwd(), "source/component/capability/index.module.scss"), "utf8");
  expect(sheet).toMatch(
    /\.title \{[^}]*top: var\(--application-header-offset, 0px\);[^}]*transition: top var\(--duration\) var\(--easing\);/,
  );
});
