import { join } from "node:path";
import { expect, test } from "vitest";
import { DESIGN_ROOTS } from "@sharadox/sharadox-web-library/content/design-root";
import { DESIGN_SOURCE } from "@sharadox/sharadox-web-library/content/design-source";
import { designExampleRead } from "@sharadox/sharadox-web-library/utility/design-example-read";
import { designPartRead, designPieces } from "@sharadox/sharadox-web-library/utility/design-part-read";

test("in step with the installed design system: every piece sharadox.com uses, its parts and its examples (pnpm design-source:build)", () => {
  const folder = join(process.cwd(), "node_modules/@sharadox/sharadox-design-web-library/distribution");
  const parts = designPartRead(folder);
  const examples = designExampleRead(folder);
  expect(DESIGN_SOURCE).toEqual(
    Object.fromEntries(
      designPieces(parts, DESIGN_ROOTS).map((piece) => [piece, { parts: parts[piece], examples: examples[piece] }]),
    ),
  );
});
