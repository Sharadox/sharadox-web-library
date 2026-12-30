import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { SiteLayout } from "@sharadox/sharadox-web-library/component/site-layout";

vi.mock("next/navigation", () => ({ usePathname: () => "/en", useRouter: () => ({ push: () => {} }) }));

beforeEach(() => {
  localStorage.clear();
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      disconnect() {}
    },
  );
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  );
  vi.stubGlobal("matchMedia", () => ({ matches: false, addEventListener: () => {}, removeEventListener: () => {} }));
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

test("the skip link, the header, the page and the footer", () => {
  render(
    <SiteLayout locale="en">
      <main id="content">Page</main>
    </SiteLayout>,
  );
  expect(screen.getByRole("link", { name: "Skip to Main Content" }).getAttribute("href")).toBe("#content");
  expect(screen.getByRole("banner")).toBeTruthy();
  expect(screen.getByRole("main").textContent).toBe("Page");
  expect(screen.getByRole("contentinfo")).toBeTruthy();
});
