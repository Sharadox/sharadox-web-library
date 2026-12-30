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

test("the logotype, the global navigation, and Settings, Communications and Sign In", () => {
  render(<SiteHeader locale="en" />);
  const header = screen.getByRole("banner");
  expect(within(header).getByRole("link", { name: "Sharadox Home" }).getAttribute("href")).toBe("/en");
  const main = within(header).getByRole("navigation", { name: "Main" });
  expect(within(main).getByRole("link", { name: "Portfolio" }).getAttribute("aria-current")).toBe("page");
  expect(within(main).getByRole("button", { name: "Legal" })).toBeTruthy();
  expect(within(header).getByRole("button", { name: "Settings" })).toBeTruthy();
  expect(within(header).getByRole("button", { name: /^Communications/ })).toBeTruthy();
  expect(within(header).getByRole("link", { name: "Sign In" }).getAttribute("href")).toBe("/en/sign-in");
});

test("the phone's menu holds the navigation as a list", () => {
  render(<SiteHeader locale="pt" />);
  fireEvent.click(screen.getByRole("button", { name: "Abrir o Menu" }));
  const lists = screen.getAllByRole("navigation", { name: "Principal" });
  expect(lists.at(-1)!.getAttribute("data-orientation")).toBe("vertical");
  expect(within(lists.at(-1)!).getByRole("group", { name: "Legal" })).toBeTruthy();
});

test("it hides on scroll unless the visitor turned it off in Settings, which it follows at once", () => {
  localStorage.clear();
  render(<SiteHeader locale="en" />);
  const header = screen.getByRole("banner");
  const scrollTo = (y: number) => {
    Object.defineProperty(window, "scrollY", { configurable: true, value: y });
    act(() => fireEvent.scroll(window));
  };
  Object.defineProperty(HTMLElement.prototype, "offsetHeight", { configurable: true, get: () => 65 });
  scrollTo(400);
  expect(header.hasAttribute("data-hidden")).toBe(true);
  scrollTo(100);
  fireEvent.click(within(header).getByRole("button", { name: "Settings" }));
  fireEvent.click(screen.getByRole("switch", { name: "Hide Header on Scroll" }));
  scrollTo(800);
  expect(header.hasAttribute("data-hidden")).toBe(false);
  localStorage.clear();
});
