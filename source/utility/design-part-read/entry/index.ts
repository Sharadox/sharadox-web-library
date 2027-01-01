// design-source:build: writes content/design-source from the installed design system (never edited by hand).
import { writeFileSync } from "node:fs";
import { DESIGN_ROOTS } from "@sharadox/sharadox-web-library/content/design-root";
import { designExampleRead } from "@sharadox/sharadox-web-library/utility/design-example-read";
import { designPartRead, designPieces } from "@sharadox/sharadox-web-library/utility/design-part-read";

const folder = new URL("../../../../node_modules/@sharadox/sharadox-design-web-library/distribution", import.meta.url)
  .pathname;
const parts = designPartRead(folder);
const examples = designExampleRead(folder);
const source = Object.fromEntries(
  designPieces(parts, DESIGN_ROOTS).map((piece) => [piece, { parts: parts[piece], examples: examples[piece] }]),
);
const output = new URL("../../../content/design-source/index.ts", import.meta.url);
writeFileSync(
  output,
  `/**
 * Every design system piece sharadox.com uses (\`DESIGN_ROOTS\` and every piece they are built from), each with the
 * pieces it is built from and its usage examples, read from the installed \`@sharadox/sharadox-design-web-library\`.
 * Written by \`pnpm design-source:build\`; never edited by hand.
 *
 * @example
 * DESIGN_SOURCE.button.parts; // ["box", "button-default", "form-context"]
 */
export const DESIGN_SOURCE: Record<string, { parts: readonly string[]; examples: readonly string[] }> = ${JSON.stringify(source)};
`,
);
console.log(`The design system's pieces written to ${output.pathname}`);
