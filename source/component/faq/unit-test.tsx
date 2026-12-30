import { readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "vitest";

test("its sticky heading follows the header, 56 under it while it shows, 56 from the top while it hides", () => {
  const sheet = readFileSync(join(process.cwd(), "source/component/faq/index.module.scss"), "utf8");
  expect(sheet).toMatch(
    /\.aside \{[^}]*top: calc\(var\(--application-header-offset, 0px\) \+ 56px\);[^}]*transition: top var\(--duration\) var\(--easing\);/,
  );
});
