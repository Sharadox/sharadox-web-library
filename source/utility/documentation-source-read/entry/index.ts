// documentation-source:build: copies each documented library's documentation.json into content/documentation-source,
// and its index into content/documentation-index (never edited by hand).
import { writeFileSync } from "node:fs";
import { DOCUMENTATION_ROOTS } from "@sharadox/sharadox-web-library/content/documentation-root";
import {
  documentationIndex,
  documentationSourceRead,
} from "@sharadox/sharadox-web-library/utility/documentation-source-read";

const root = new URL("../../../../", import.meta.url).pathname;
const source = documentationSourceRead(root, DOCUMENTATION_ROOTS);
const write = (folder: string, text: string) => {
  const output = new URL(`../../../content/${folder}/index.ts`, import.meta.url);
  writeFileSync(output, text);
  console.log(`written: ${output.pathname}`);
};
write(
  "documentation-source",
  `import type { Documentation } from "@sharadox/library-build-web-library/documentation-read/type";
import type { DocumentationRepository } from "@sharadox/sharadox-web-library/content/documentation-root";

/**
 * Every documented library's whole documentation (\`DOCUMENTATION_ROOTS\`), by repository: a copy of each installed
 * package's \`documentation.json\` (this package's own from its root). Written by \`pnpm documentation-source:build\`;
 * never edited by hand. Server only: the browser gets \`DOCUMENTATION_INDEX\`.
 *
 * @example
 * DOCUMENTATION_SOURCE["icon-web-library"].modules[0].name; // "brand-icon"
 */
export const DOCUMENTATION_SOURCE: Record<DocumentationRepository, Documentation> = ${JSON.stringify(source)};
`,
);
write(
  "documentation-index",
  `import type { DocumentationRepository } from "@sharadox/sharadox-web-library/content/documentation-root";
import type { DocumentationIndexEntry } from "@sharadox/sharadox-web-library/utility/documentation-source-read/type";

/**
 * What the navigation needs of every documented library: its name, description and modules' names
 * (\`documentationIndex\` of \`DOCUMENTATION_SOURCE\`). Written by \`pnpm documentation-source:build\`; never edited by hand.
 *
 * @example
 * DOCUMENTATION_INDEX["icon-web-library"].modules[0]; // "brand-icon"
 */
export const DOCUMENTATION_INDEX: Record<DocumentationRepository, DocumentationIndexEntry> = ${JSON.stringify(documentationIndex(source))};
`,
);
