import { act, cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { installBrowserEnvironment } from "@sharadox/test-web-library/browser-environment";
import { CORNER_STYLES } from "@sharadox/sharadox-web-library/content/style";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: () => {} }) }));
const { Navigation } = await import("@sharadox/sharadox-web-library/component/navigation");

beforeEach(() => installBrowserEnvironment());
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  localStorage.clear();
});

test("Sharadox's bar by default: its logo, its section links and Start a Project", () => {
  render(<Navigation locale="en" />);
  const bar = screen.getByRole("banner");
  expect(within(bar).getByRole("link", { name: "Sharadox Home" })).toBeTruthy();
  expect(within(bar).getByRole("link", { name: "Portfolio" })).toBeTruthy();
  expect(within(bar).getByRole("link", { name: /Start a Project/ })).toBeTruthy();
  expect(within(bar).queryByRole("radiogroup", { name: "Corners" })).toBeNull();
  expect(bar.className).not.toMatch(/two-switches/);
});

test("a site of the family gives its own logo, links and action, and its styles' switches", async () => {
  render(
    <Navigation
      locale="en"
      path="/privacy"
      logo={<a href="/en">Micael Pires</a>}
      links={[]}
      action={<a href="/sign-in">Sign In</a>}
      styles={CORNER_STYLES}
    />,
  );
  const bar = screen.getByRole("banner");
  expect(within(bar).getByRole("link", { name: "Micael Pires" })).toBeTruthy();
  expect(within(bar).queryByRole("link", { name: "Sharadox Home" })).toBeNull();
  expect(within(bar).queryByRole("link", { name: "Portfolio" })).toBeNull();
  expect(within(bar).queryByRole("link", { name: /Start a Project/ })).toBeNull();
  expect(within(bar).getByRole("link", { name: "Sign In" })).toBeTruthy();
  expect(within(bar).getByRole("radiogroup", { name: "Corners" })).toBeTruthy();
  // Two switches need more room: they move into the menu at a wider width (the stylesheet's "two-switches").
  expect(bar.className).toMatch(/two-switches/);
  // The phone menu holds the action and the switches too.
  await act(async () => screen.getByRole("button", { name: "Open menu" }).click());
  const menu = document.getElementById("menu")!;
  expect(within(menu).getByRole("link", { name: "Sign In" })).toBeTruthy();
  expect(within(menu).getByRole("radiogroup", { name: "Corners" })).toBeTruthy();
});

test("no action at all leaves the bar and the menu without one", async () => {
  render(<Navigation locale="pt" logo={<a href="/pt">Micael Pires</a>} links={[]} action={null} />);
  expect(screen.queryByRole("link", { name: /Começar um Projeto|Iniciar/ })).toBeNull();
  await act(async () => screen.getByRole("button", { name: "Abrir menu" }).click());
  // Only the language switch, which joins the menu on phones.
  const menu = document.getElementById("menu")!;
  const others = within(menu)
    .queryAllByRole("link")
    .filter((link) => !link.closest('[role="group"]'));
  expect(others).toHaveLength(0);
});
