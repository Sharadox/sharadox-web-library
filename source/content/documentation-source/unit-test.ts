import { expect, test } from "vitest";
import { DOCUMENTATION_INDEX } from "@sharadox/sharadox-web-library/content/documentation-index";
import { DOCUMENTATION_ROOTS } from "@sharadox/sharadox-web-library/content/documentation-root";
import { DOCUMENTATION_SOURCE } from "@sharadox/sharadox-web-library/content/documentation-source";
import {
  documentationIndex,
  documentationSourceRead,
} from "@sharadox/sharadox-web-library/utility/documentation-source-read";

test("in step with each installed library's documentation.json, and this package's own (pnpm documentation-source:build)", () => {
  const source = documentationSourceRead(process.cwd(), DOCUMENTATION_ROOTS);
  expect(DOCUMENTATION_SOURCE).toEqual(source);
  expect(DOCUMENTATION_INDEX).toEqual(documentationIndex(source));
});

