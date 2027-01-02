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
  // The way back: an arrow before the column's small title (the project's name), not a row of the navigation.
  expect(within(navigation).queryByRole("button", { name: "Back to Portfolio" })).toBeNull();
  const column = screen.getByRole("complementary", { name: "Portfolio" });
  const back = within(column).getByRole("button", { name: "Back to Portfolio" });
  expect(back.parentElement!.textContent).toBe("Luis Pires Decor");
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

test("the documentation's: a design piece's page opens the design system's group on arrival", () => {
  pathname = "/en/documentation/design/component/screen-panel";
  render(<AreaNavigation locale="en" area="documentation" />);
  const navigation = screen.getByRole("navigation", { name: "Documentation" });
  expect(within(navigation).getByRole("link", { name: "Screen Panel" }).getAttribute("aria-current")).toBe("page");
});

test("the documentation's: a library's module page opens its library on arrival", () => {
  pathname = "/en/documentation/icon-web-library/icon";
  render(<AreaNavigation locale="en" area="documentation" />);
  const navigation = screen.getByRole("navigation", { name: "Documentation" });
  expect(within(navigation).getByRole("link", { name: "icon" }).getAttribute("aria-current")).toBe("page");
});
