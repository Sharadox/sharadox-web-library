import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { expect, test } from "vitest";
import {
  documentationIndex,
  documentationSourceRead,
} from "@sharadox/sharadox-web-library/utility/documentation-source-read";

const documentation = (name: string) => ({
  name,
  description: `${name} does one thing.`,
  homepage: "",
  guide: "",
  install: `pnpm add ${name}`,
  modules: [{ name: "thing", summary: "", exports: [] }],
});

test("reads each library's documentation.json: installed packages', and the package's own from its root", () => {
  const root = mkdtempSync(join(tmpdir(), "documentation-source-"));
  writeFileSync(join(root, "package.json"), JSON.stringify({ name: "@sharadox/own-web-library" }));
  writeFileSync(join(root, "documentation.json"), JSON.stringify(documentation("@sharadox/own-web-library")));
  mkdirSync(join(root, "node_modules/@sharadox/other-web-library"), { recursive: true });
  writeFileSync(
    join(root, "node_modules/@sharadox/other-web-library/documentation.json"),
    JSON.stringify(documentation("@sharadox/other-web-library")),
  );
  const source = documentationSourceRead(root, ["other-web-library", "own-web-library"]);
  expect(Object.keys(source)).toEqual(["other-web-library", "own-web-library"]);
  expect(source["own-web-library"]!.name).toBe("@sharadox/own-web-library");
  expect(() => documentationSourceRead(root, ["missing-web-library"])).toThrow(
    "missing-web-library has no documentation.json: install a version written by documentation-generate",
  );
});

test("indexes each library by its name, description and modules' names, for the navigation", () => {
  expect(documentationIndex({ "own-web-library": documentation("@sharadox/own-web-library") })).toEqual({
    "own-web-library": {
      name: "@sharadox/own-web-library",
      description: "@sharadox/own-web-library does one thing.",
      modules: ["thing"],
    },
  });
});
