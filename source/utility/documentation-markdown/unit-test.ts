import { expect, test } from "vitest";
import { DESIGN_SOURCE } from "@sharadox/sharadox-web-library/content/design-source";
import { sitePages } from "@sharadox/sharadox-web-library/content/page";
import {
  documentationMarkdown,
  documentationMarkdownPaths,
} from "@sharadox/sharadox-web-library/utility/documentation-markdown";

test("every documentation page has its Markdown, and no other page does", () => {
  const paths = documentationMarkdownPaths();
  expect(paths).toEqual(
    sitePages("en")
      .map((page) => page.path)
      .filter((path) => path.startsWith("/documentation")),
  );
  for (const path of paths) expect(documentationMarkdown(path)).toMatch(/^# .+\n\n> .+/);
  expect(documentationMarkdown("/privacy")).toBeUndefined();
  expect(documentationMarkdown("/documentation/missing")).toBeUndefined();
});

test("the overview links the design system and every library's Markdown", () => {
  const overview = documentationMarkdown("/documentation")!;
  expect(overview).toContain("# Documentation\n\n> Every open library");
  expect(overview).toContain("- [Design](https://sharadox.com/documentation/design.md): ");
  expect(overview).toContain("- [icon-web-library](https://sharadox.com/documentation/icon-web-library.md): ");
});

test("a library's Markdown: its install command, guide and modules, each linked", () => {
  const library = documentationMarkdown("/documentation/icon-web-library")!;
  expect(library).toContain("## Install\n\n```sh\npnpm add @sharadox/icon-web-library\n```");
  expect(library).toContain("## Guide\n\n");
  expect(library).toContain("- [icon](https://sharadox.com/documentation/icon-web-library/icon.md): ");
});

test("a module's Markdown: every export with its signature, words, properties and examples", () => {
  const module = documentationMarkdown("/documentation/icon-web-library/icon")!;
  expect(module.startsWith("# @sharadox/icon-web-library/icon\n\n> A line icon")).toBe(true);
  expect(module).toContain("## `Icon` (component)\n\n```ts\nIcon(properties: IconProperties)");
});

test("the design system's Markdown: its overview, its guide, its foundations and every piece with its API", () => {
  const design = documentationMarkdown("/documentation/design")!;
  expect(design).toContain("- [Guide](https://sharadox.com/documentation/design/guide.md)");
  expect(design).toContain("- [Button](https://sharadox.com/documentation/design/component/button.md): ");
  expect(design).toContain("## More Modules");
  expect(documentationMarkdown("/documentation/design/guide")).toContain("## Set up");
  expect(documentationMarkdown("/documentation/design/color")).toContain(
    "https://sharadox.com/en/documentation/design/color",
  );
  const button = documentationMarkdown("/documentation/design/component/button")!;
  expect(button).toContain("## Import\n\n```ts\n@sharadox/sharadox-design-web-library/button\n```");
  expect(button).toContain("## Built From\n\n- [Box](https://sharadox.com/documentation/design/component/box.md)");
  expect(button).toContain("## API\n\n### `Button` (component)");
  expect(
    Object.keys(DESIGN_SOURCE).every((piece) => documentationMarkdown(`/documentation/design/component/${piece}`)),
  ).toBe(true);
});
