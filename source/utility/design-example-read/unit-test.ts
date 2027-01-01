import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { expect, test } from "vitest";
import { designExampleRead } from "@sharadox/sharadox-web-library/utility/design-example-read";

function fixture(files: Record<string, string>): string {
  const folder = mkdtempSync(join(tmpdir(), "design-example-"));
  for (const [name, text] of Object.entries(files)) {
    mkdirSync(join(folder, name, ".."), { recursive: true });
    writeFileSync(join(folder, name), text);
  }
  return folder;
}

test("each piece's examples, as its documentation writes them; a style-only piece is used by its name", () => {
  const folder = fixture({
    "button/index.d.ts": `/**
 * A button.
 *
 * @example
 * <Button>Save</Button>
 * <Button href="/en">Home</Button>
 */
export declare function Button(): void;
/**
 * Its look.
 *
 * @example
 * buttonLook("filled"); // "…"
 */
export declare function buttonLook(): void;`,
    "gradient-line/_index.scss": "@mixin line {}",
    "empty/index.d.ts": "export declare const NOTHING = 1;",
  });
  expect(designExampleRead(folder)).toEqual({
    button: ['<Button>Save</Button>\n<Button href="/en">Home</Button>', 'buttonLook("filled"); // "…"'],
    empty: [],
    "gradient-line": ['@use "gradient-line";'],
  });
});
