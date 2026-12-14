// font-advance:build: writes content/font-advance from the library's Geist files (never edited by hand).
import { readFileSync, writeFileSync } from "node:fs";
import { fontAdvanceRead } from "@sharadox/sharadox-web-library/utility/font-advance-read";

const font = (name: string) =>
  fontAdvanceRead(readFileSync(new URL(`../../../asset/font/${name}.ttf`, import.meta.url)));
const output = new URL("../../../content/font-advance/index.ts", import.meta.url);
writeFileSync(
  output,
  `/**
 * Geist's advance widths in thousandths of an em, by weight, for the characters share cards set (\`FONT_ADVANCE_CHARACTERS\`),
 * so a card can break its lines itself. Written by \`pnpm font-advance:build\` from the library's fonts; never edited by hand.
 *
 * @example
 * FONT_ADVANCE[600].A; // 709
 */
export const FONT_ADVANCE = {
  400: ${JSON.stringify(font("Geist-Regular"))},
  600: ${JSON.stringify(font("Geist-SemiBold"))},
} as const satisfies Record<400 | 600, Record<string, number>>;
`,
);
console.log(`Geist's advances written to ${output.pathname}`);
