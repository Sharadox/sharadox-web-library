import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { DocumentationLibraryPage } from "@sharadox/sharadox-web-library/component/documentation-library-page";
import { DOCUMENTATION_SOURCE } from "@sharadox/sharadox-web-library/content/documentation-source";

afterEach(cleanup);

const section = (name: string) => screen.getByRole("heading", { level: 2, name }).closest("section")!;

test("a library's page: its name and what it is, how to install it, its guide, its modules and its Markdown", () => {
  render(<DocumentationLibraryPage locale="en" repository="icon-web-library" />);
  const { name, description, modules } = DOCUMENTATION_SOURCE["icon-web-library"];
  expect(screen.getByRole("heading", { level: 1, name })).toBeTruthy();
  expect(screen.getByText(description)).toBeTruthy();
  expect(section("Install").textContent).toContain("pnpm add @sharadox/icon-web-library");
  expect(section("Guide").textContent).toContain("Corner styles");
  expect(
    within(section("Modules"))
      .getAllByRole("link")
      .map((link) => link.getAttribute("href")),
  ).toEqual(modules.map((module) => `/en/documentation/icon-web-library/${module.name}`));
  expect(within(section("For AI Assistants")).getByRole("link", { name: "Markdown" }).getAttribute("href")).toBe(
    "/documentation/icon-web-library.md",
  );
});

test("in Portuguese, its parts named in Portuguese", () => {
  render(<DocumentationLibraryPage locale="pt" repository="library-build-web-library" />);
  expect(screen.getAllByRole("heading", { level: 2 }).map((heading) => heading.textContent)).toEqual(
    expect.arrayContaining(["Instalar", "Guia", "Módulos", "Para Assistentes de IA"]),
  );
});
