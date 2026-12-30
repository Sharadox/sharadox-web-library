import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { AreaNavigation } from "@sharadox/sharadox-web-library/component/area-navigation";

let pathname = "/en/portfolio";
vi.mock("next/navigation", () => ({ usePathname: () => pathname }));

beforeEach(() => {
  localStorage.clear();
  vi.stubGlobal("matchMedia", () => ({ matches: true, addEventListener: () => {}, removeEventListener: () => {} }));
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

test("the Portfolio's: All Projects, then each project's submenu with its page and its website", () => {
  pathname = "/en/portfolio";
  render(<AreaNavigation locale="en" area="portfolio" />);
  const navigation = screen.getByRole("navigation", { name: "Portfolio" });
  expect(within(navigation).getByRole("link", { name: "All Projects" }).getAttribute("aria-current")).toBe("page");
  fireEvent.click(within(navigation).getByRole("button", { name: "Luis Pires Decor" }));
  expect(within(navigation).getByRole("link", { name: "Overview" }).getAttribute("href")).toBe(
    "/en/portfolio/luis-pires-decor-website-and-rebranding",
  );
  expect(within(navigation).getByRole("link", { name: "Website" }).getAttribute("target")).toBe("_blank");
  expect(within(navigation).getByRole("button", { name: "Back to Portfolio" })).toBeTruthy();
});

test("the legal pages', in Portuguese", () => {
  pathname = "/pt/license";
  render(<AreaNavigation locale="pt" area="legal" />);
  const navigation = screen.getByRole("navigation", { name: "Legal" });
  expect(within(navigation).getByRole("link", { name: "Licença" }).getAttribute("aria-current")).toBe("page");
  expect(within(navigation).getByRole("link", { name: "Política de Privacidade" }).getAttribute("href")).toBe(
    "/pt/privacy",
  );
  expect(screen.getByRole("button", { name: "Recolher" })).toBeTruthy();
});
