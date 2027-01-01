import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { expect, test } from "vitest";
import { designPartRead, designPieces } from "@sharadox/sharadox-web-library/utility/design-part-read";

const PACKAGE = "@sharadox/sharadox-design-web-library";

function fixture(files: Record<string, string>): string {
  const folder = mkdtempSync(join(tmpdir(), "design-part-"));
  for (const [name, text] of Object.entries(files)) {
    mkdirSync(join(folder, name, ".."), { recursive: true });
    writeFileSync(join(folder, name), text);
  }
  return folder;
}

test("each piece's parts: the pieces its code imports and its style uses, once each, in order; never itself or a type", () => {
  const folder = fixture({
    "button/index.js": `import { Box } from "${PACKAGE}/box";\nimport { a } from "${PACKAGE}/form-context";\nimport "${PACKAGE}/box";\nimport { b } from "${PACKAGE}/button";`,
    "button/index.module.scss": `@use "presence";\n@use "sass:math";\n.a { color: red; }`,
    "box/index.js": `export const Box = 1;`,
    "form-context/index.js": `import type { T } from "${PACKAGE}/box/type";`,
    "presence/index.js": `export {};`,
    "presence/_index.scss": `@use "glow-layer";`,
    "glow-layer/_index.scss": `.b {}`,
    "README.md": "not a piece",
  });
  expect(designPartRead(folder)).toEqual({
    box: [],
    button: ["box", "form-context", "presence"],
    "form-context": [],
    "glow-layer": [],
    presence: ["glow-layer"],
  });
});

test("the pieces a site uses: those it imports and, through them, every piece they are built from", () => {
  const parts = { a: ["b", "c"], b: ["c"], c: [], d: ["a"], e: [] };
  expect(designPieces(parts, ["a", "e"])).toEqual(["a", "b", "c", "e"]);
});
