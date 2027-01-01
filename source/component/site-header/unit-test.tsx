import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { SiteHeader } from "@sharadox/sharadox-web-library/component/site-header";

vi.mock("next/navigation", () => ({ usePathname: () => "/en/portfolio", useRouter: () => ({ push: () => {} }) }));

beforeEach(() => {
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      disconnect() {}
    },
  );
  vi.stubGlobal("matchMedia", () => ({ matches: false, addEventListener: () => {}, removeEventListener: () => {} }));
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

test("the logotype, the global navigation, and Settings, Communications and the Account", () => {
  render(<SiteHeader locale="en" />);
  const header = screen.getByRole("banner");
  expect(within(header).getByRole("link", { name: "Sharadox Home" }).getAttribute("href")).toBe("/en");
  const main = within(header).getByRole("navigation", { name: "Main" });
  expect(within(main).getByRole("link", { name: "Portfolio" }).getAttribute("aria-current")).toBe("page");
  expect(within(main).getByRole("button", { name: "Legal" })).toBeTruthy();
  expect(within(header).getByRole("button", { name: "Settings" })).toBeTruthy();
  expect(within(header).getByRole("button", { name: /^Communications/ })).toBeTruthy();
  // Its tip says Account (the browser's own, from its name), and it leads to the Account page.
  const account = within(header).getByRole("link", { name: "Account" });
  expect(account.getAttribute("href")).toBe("/en/account");
  expect(account.getAttribute("title")).toBe("Account");
});

test("Sharadox's announcement sits inside the header, over its row", () => {
  localStorage.clear();
  render(<SiteHeader locale="en" />);
  const header = screen.getByRole("banner");
  expect(header.firstElementChild).toBe(within(header).getByRole("region", { name: "Announcement" }));
});

test("the phone's menu holds the navigation as full-width rows, Legal a submenu with its back button in the language", () => {
  render(<SiteHeader locale="pt" />);
  fireEvent.click(screen.getByRole("button", { name: "Abrir o Menu" }));
  const menu = () => screen.getAllByRole("navigation", { name: "Principal" }).at(-1)!;
  expect(menu().getAttribute("data-orientation")).toBe("vertical");
  expect(within(menu()).queryByRole("group")).toBeNull();
  fireEvent.click(within(menu()).getByRole("button", { name: "Legal" }));
  // The menu stays open, Legal's pages in it, after the way back.
  expect(within(menu()).getByRole("button", { name: "Voltar a Principal" })).toBeTruthy();
  expect(within(menu()).getByRole("link", { name: "Política de Privacidade" })).toBeTruthy();
});

test("it stays as the page scrolls until the visitor turns Hide Header on Scroll on in Settings, which it follows at once", () => {
  localStorage.clear();
  render(<SiteHeader locale="en" />);
  const header = screen.getByRole("banner");
  const scrollTo = (y: number) => {
    Object.defineProperty(window, "scrollY", { configurable: true, value: y });
    act(() => fireEvent.scroll(window));
  };
  Object.defineProperty(HTMLElement.prototype, "offsetHeight", { configurable: true, get: () => 65 });
  scrollTo(400);
  expect(header.hasAttribute("data-hidden")).toBe(false);
  scrollTo(100);
  fireEvent.click(within(header).getByRole("button", { name: "Settings" }));
  fireEvent.click(screen.getByRole("switch", { name: "Hide Header on Scroll" }));
  // Never while something in it is open: Settings closes first.
  fireEvent.keyDown(document.activeElement!, { key: "Escape" });
  scrollTo(800);
  expect(header.hasAttribute("data-hidden")).toBe(true);
  localStorage.clear();
});
