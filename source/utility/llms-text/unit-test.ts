import { expect, test } from "vitest";
import { SERVICES } from "@sharadox/sharadox-web-library/content/services";
import { documentationMarkdownPaths } from "@sharadox/sharadox-web-library/utility/documentation-markdown";
import { llmsText } from "@sharadox/sharadox-web-library/utility/llms-text";

test("describes Sharadox for AI assistants in llms.txt form", () => {
  const text = llmsText();
  expect(text.startsWith("# Sharadox\n\n> Technologies that simplify the world.\n\nSharadox is a brand studio")).toBe(
    true,
  );
  for (const service of SERVICES.items)
    for (const card of service.cards) expect(text).toContain(`- ${service.title.en}, ${card.title.en}: `);
  expect(text).toContain("1. Understand: We start with your business, not with code.");
  expect(text).toContain("- Email: contact@sharadox.com");
  expect(text).toContain("[License](https://sharadox.com/en/license)");
});

test("lists every page of the documentation in Markdown, each with its title and what it is", () => {
  const text = llmsText();
  expect(text).toContain("## Documentation\n\n");
  expect(text).toContain("- [Documentation](https://sharadox.com/documentation.md): Every open library");
  expect(text).toContain(
    "- [@sharadox/icon-web-library/icon](https://sharadox.com/documentation/icon-web-library/icon.md): ",
  );
  expect(text).toContain("- [Button](https://sharadox.com/documentation/design/component/button.md): ");
  expect(text.match(/\]\(https:\/\/sharadox\.com\/documentation[^)]*\.md\)/g)).toHaveLength(
    documentationMarkdownPaths().length,
  );
});
