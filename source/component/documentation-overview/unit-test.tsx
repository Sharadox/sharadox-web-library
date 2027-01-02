import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { DocumentationOverview } from "@sharadox/sharadox-web-library/component/documentation-overview";

afterEach(cleanup);

test("the documentation's overview: the design system first, then every library, each leading to its section", () => {
  render(<DocumentationOverview locale="en" />);
  expect(screen.getByRole("heading", { level: 1, name: "Documentation" })).toBeTruthy();
  const parts = screen.getAllByRole("heading", { level: 2 }).map((heading) => heading.textContent);
  expect(parts).toEqual(["Design", "Libraries", "For AI Assistants"]);
  const design = screen.getByRole("heading", { level: 2, name: "Design" }).closest("section")!;
  expect(within(design).getByRole("link", { name: "Open" }).getAttribute("href")).toBe("/en/documentation/design");
  const libraries = screen.getByRole("heading", { level: 2, name: "Libraries" }).closest("section")!;
  expect(
    within(libraries)
      .getAllByRole("link")
      .map((link) => link.getAttribute("href")),
  ).toEqual([
    "/en/documentation/icon-web-library",
    "/en/documentation/sharadox-brand-web-library",
    "/en/documentation/sharadox-web-library",
    "/en/documentation/library-build-web-library",
  ]);
  expect(screen.getByRole("link", { name: "Markdown" }).getAttribute("href")).toBe("/documentation.md");
});

test("in Portuguese", () => {
  render(<DocumentationOverview locale="pt" />);
  expect(screen.getByRole("heading", { level: 1, name: "Documentação" })).toBeTruthy();
  expect(screen.getByRole("heading", { level: 2, name: "Bibliotecas" })).toBeTruthy();
});
