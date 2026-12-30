import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { AreaBody } from "@sharadox/sharadox-web-library/component/area-body";

let pathname: string | null = "/en/privacy";
vi.mock("next/navigation", () => ({ usePathname: () => pathname }));

beforeEach(() => {
  vi.stubGlobal("matchMedia", () => ({ matches: true, addEventListener: () => {}, removeEventListener: () => {} }));
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

test("an area's pages sit beside its local navigation, kept while they change", () => {
  render(
    <AreaBody>
      <main>Page</main>
    </AreaBody>,
  );
  expect(screen.getByRole("navigation", { name: "Legal" })).toBeTruthy();
  expect(screen.getByRole("main").textContent).toBe("Page");
  pathname = "/pt/portfolio";
  cleanup();
  render(
    <AreaBody>
      <main>Página</main>
    </AreaBody>,
  );
  expect(screen.getByRole("navigation", { name: "Portefólio" })).toBeTruthy();
});

test("other pages alone, as they are", () => {
  for (const path of ["/en", null]) {
    pathname = path;
    const { container } = render(
      <AreaBody>
        <main>Page</main>
      </AreaBody>,
    );
    expect(container.innerHTML).toBe("<main>Page</main>");
    cleanup();
  }
});
