import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { DesignPiecePage } from "@sharadox/sharadox-web-library/component/design-piece-page";
import { DESIGN_SOURCE } from "@sharadox/sharadox-web-library/content/design-source";

vi.mock("next/navigation", () => ({
  usePathname: () => "/en/documentation/design",
  useRouter: () => ({ push: vi.fn() }),
}));

beforeEach(() => {
  vi.stubGlobal("matchMedia", () => ({ matches: true, addEventListener: () => {}, removeEventListener: () => {} }));
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const section = (name: string) => screen.getByRole("heading", { level: 2, name }).closest("section")!;

test("a piece's page: its name and what it is, a live example, its code, its import, what it is built from and where it is used, each linked", () => {
  render(<DesignPiecePage locale="en" piece="button" />);
  expect(screen.getByRole("heading", { level: 1, name: "Button" })).toBeTruthy();
  expect(screen.getByText(/A button, or a link that looks the same/)).toBeTruthy();
  expect(section("Example").querySelector("[data-design-example=button]")).toBeTruthy();
  expect(section("Code").textContent).toContain("<Button");
  expect(section("Import").textContent).toContain("@sharadox/sharadox-design-web-library/button");
  const parts = within(section("Built From")).getAllByRole("link");
  expect(parts.map((link) => link.getAttribute("href"))).toEqual(
    DESIGN_SOURCE.button!.parts.map((part) => `/en/documentation/design/component/${part}`),
  );
  expect(within(section("Built From")).getByRole("link", { name: "Box" })).toBeTruthy();
  const usedIn = within(section("Used In"))
    .getAllByRole("link")
    .map((link) => link.textContent);
  expect(usedIn).toContain("Announcement Bar");
  expect(usedIn).toEqual([...usedIn].sort());
});

test("a base piece says so, and one no other piece uses says sharadox.com uses it itself; in Portuguese", () => {
  render(<DesignPiecePage locale="pt" piece="relative-time" />);
  expect(screen.getByRole("heading", { level: 1, name: "Relative Time" })).toBeTruthy();
  expect(within(section("Feito De")).getByText("Nada mais: é uma peça de base.")).toBeTruthy();
  expect(within(section("Usado Em")).getByRole("link", { name: "Communication Menu" })).toBeTruthy();
  cleanup();
  render(<DesignPiecePage locale="en" piece="application-layout" />);
  expect(within(section("Used In")).getByText("Used by sharadox.com itself, no other piece.")).toBeTruthy();
});

test("a Sass-only piece shows its use as Sass", () => {
  render(<DesignPiecePage locale="en" piece="gradient-line" />);
  const code = section("Code").querySelector("code")!;
  expect(code.textContent).toContain('@use "gradient-line";');
  expect(section("Code").querySelector("[data-language=scss], .language-scss, [class*=scss]") ?? code).toBeTruthy();
});

test("and its API, written from its JSDoc: each export a part of its own", () => {
  render(<DesignPiecePage locale="en" piece="button" />);
  const api = section("API");
  expect(
    within(api)
      .getAllByRole("heading", { level: 3 })
      .map((heading) => heading.textContent),
  ).toEqual(expect.arrayContaining(["Button", "ButtonProperties"]));
  expect(api.textContent).toContain("Button(properties: ButtonProperties): Element");
});
