import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { DocumentationMarkdown } from "@sharadox/sharadox-web-library/component/documentation-markdown";

afterEach(cleanup);

test("draws the library's own Markdown (JSDoc, a guide) as the page's words, its headings a level under the page's", () => {
  const { container } = render(
    <DocumentationMarkdown locale="en" markdown={"## Set Up\n\nCall `greet`.\n\n```ts\ngreet();\n```"} />,
  );
  expect(screen.getByRole("heading", { level: 2, name: "Set Up" })).toBeTruthy();
  expect(container.querySelector("p code")!.textContent).toBe("greet");
  expect(container.querySelector("pre")!.textContent).toBe("greet();");
  expect(screen.getByRole("button", { name: "Copy" })).toBeTruthy();
});

test("a code block without a language stays plain words", () => {
  const { container } = render(<DocumentationMarkdown locale="en" markdown={"```\nsource/<item>/…\n```"} />);
  expect(container.querySelector("pre")!.textContent).toBe("source/<item>/…");
  expect(container.querySelector("[data-language]")).toBeNull();
});

test("draws inline words without a paragraph around them", () => {
  const { container } = render(<DocumentationMarkdown locale="en" markdown="A `Box`." inline />);
  expect(container.querySelector("p")).toBeNull();
  expect(container.textContent).toBe("A Box.");
});
