import { expect, test } from "vitest";
import {
  DOCUMENTATION,
  documentationLibraries,
  documentationLibraryPath,
  documentationModuleDescription,
  documentationModulePath,
  documentationSlug,
} from "@sharadox/sharadox-web-library/content/documentation";

test("the design system's section is /documentation/design, every other library's is named after its repository", () => {
  expect(DOCUMENTATION.path).toBe("/documentation");
  expect(documentationSlug("sharadox-design-web-library")).toBe("design");
  expect(documentationSlug("icon-web-library")).toBe("icon-web-library");
  expect(documentationLibraryPath("sharadox-brand-web-library")).toBe("/documentation/sharadox-brand-web-library");
  expect(documentationLibraries()).toEqual([
    "icon-web-library",
    "sharadox-brand-web-library",
    "sharadox-web-library",
    "library-build-web-library",
  ]);
});

test("a design piece shown live is its component page; any other module a page of its library", () => {
  expect(documentationModulePath("sharadox-design-web-library", "button")).toBe(
    "/documentation/design/component/button",
  );
  expect(documentationModulePath("sharadox-design-web-library", "accordion")).toBe("/documentation/design/accordion");
  expect(documentationModulePath("sharadox-web-library", "component/logo")).toBe(
    "/documentation/sharadox-web-library/component/logo",
  );
});

test("a module's description: the first sentence of its own words, else of its first export's, else what it is", () => {
  const module = (summary: string, exported: string) =>
    ({
      name: "thing",
      summary,
      exports: [
        {
          name: "a",
          kind: "constant",
          import: "",
          signatures: [],
          summary: "",
          examples: [],
          members: [],
          deprecated: null,
        },
        {
          name: "b",
          kind: "constant",
          import: "",
          signatures: [],
          summary: exported,
          examples: [],
          members: [],
          deprecated: null,
        },
      ],
    }) as const;
  expect(documentationModuleDescription(module("Its own.\nAnd more. Still.", "B's."), "@x/thing", "en")).toBe(
    "Its own.",
  );
  expect(documentationModuleDescription(module("", "What b is, with `a.b`. More."), "@x/thing", "en")).toBe(
    "What b is, with `a.b`.",
  );
  expect(documentationModuleDescription(module("", "No full stop"), "@x/thing", "en")).toBe("No full stop");
  expect(documentationModuleDescription(module("", ""), "@x/thing", "pt")).toBe(
    "Cada exportação de @x/thing, a partir do seu JSDoc.",
  );
});
