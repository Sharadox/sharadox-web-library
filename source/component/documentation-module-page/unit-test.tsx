import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { DocumentationModulePage } from "@sharadox/sharadox-web-library/component/documentation-module-page";
import { DOCUMENTATION_SOURCE } from "@sharadox/sharadox-web-library/content/documentation-source";
import { sitePage } from "@sharadox/sharadox-web-library/content/page";

afterEach(cleanup);

test("a module's page: its import as its title, its words, then each export a part of its own", () => {
  render(<DocumentationModulePage locale="en" repository="icon-web-library" module="icon" />);
  expect(screen.getByRole("heading", { level: 1, name: "@sharadox/icon-web-library/icon" })).toBeTruthy();
  const exports = DOCUMENTATION_SOURCE["icon-web-library"].modules.find((module) => module.name === "icon")!.exports;
  expect(screen.getAllByRole("heading", { level: 2 }).map((heading) => heading.textContent)).toEqual([
    ...exports.map((item) => item.name),
    "For AI Assistants",
  ]);
  expect(screen.getByRole("link", { name: "Markdown" }).getAttribute("href")).toBe(
    "/documentation/icon-web-library/icon.md",
  );
  expect(screen.getByText(/The reference is written from the code's own documentation, in English\./)).toBeTruthy();
});

test("its description is its page's, in the page's language", () => {
  render(<DocumentationModulePage locale="pt" repository="library-build-web-library" module="file-list" />);
  expect(screen.getByRole("heading", { level: 1, name: "@sharadox/library-build-web-library/file-list" })).toBeTruthy();
  const title = screen.getByRole("heading", { level: 1 });
  expect(title.nextElementSibling!.textContent).toBe(
    sitePage("pt", "/documentation/library-build-web-library/file-list")!.description,
  );
});
