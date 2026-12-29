import { act, cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { installBrowserEnvironment } from "@sharadox/test-web-library/browser-environment";
import { CORNER_STYLES } from "@sharadox/sharadox-web-library/content/style";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: () => {} }) }));
// Counts whether the animation library has been loaded: the phone menu's code waits until the menu first opens.
const loaded = vi.hoisted(() => ({ motion: 0 }));
vi.mock("motion/react", async (original) => {
  loaded.motion += 1;
  return original();
});
const { Navigation } = await import("@sharadox/sharadox-web-library/component/navigation");

beforeEach(() => installBrowserEnvironment());
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  localStorage.clear();
});

// First, before any other test opens the menu: the module stays loaded for the rest of the file.
test("the phone menu's code and its animations load only when the menu first opens, and it closes again", async () => {
  render(<Navigation locale="en" />);
  expect(loaded.motion).toBe(0);
  expect(document.getElementById("menu")).toBeNull();
  await act(async () => screen.getByRole("button", { name: "Open menu" }).click());
  await vi.waitFor(() => expect(document.getElementById("menu")).toBeTruthy(), { timeout: 2000 });
  const menu = document.getElementById("menu")!;
  expect(loaded.motion).toBe(1);
  expect(within(menu).getByRole("link", { name: /Portfolio/ })).toBeTruthy();
  expect(within(menu).getByRole("link", { name: /Start a Project/ })).toBeTruthy();
  await act(async () => screen.getByRole("button", { name: "Close menu" }).click());
  await vi.waitFor(() => expect(document.getElementById("menu")).toBeNull(), { timeout: 2000 });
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
  await vi.waitFor(() => expect(document.getElementById("menu")).toBeTruthy(), { timeout: 2000 });
  const menu = document.getElementById("menu")!;
  expect(within(menu).getByRole("link", { name: "Sign In" })).toBeTruthy();
  expect(within(menu).getByRole("radiogroup", { name: "Corners" })).toBeTruthy();
});

test("no action at all leaves the bar and the menu without one", async () => {
  render(<Navigation locale="pt" logo={<a href="/pt">Micael Pires</a>} links={[]} action={null} />);
  expect(screen.queryByRole("link", { name: /Começar um Projeto|Iniciar/ })).toBeNull();
  await act(async () => screen.getByRole("button", { name: "Abrir menu" }).click());
  await vi.waitFor(() => expect(document.getElementById("menu")).toBeTruthy(), { timeout: 2000 });
  // Only the language switch, which joins the menu on phones.
  const menu = document.getElementById("menu")!;
  const others = within(menu)
    .queryAllByRole("link")
    .filter((link) => !link.closest('[role="group"]'));
  expect(others).toHaveLength(0);
});

test("the bar's action sits in a slot that may grow narrower than its content, so a ButtonGroup shrinks to its icon", async () => {
  render(
    <Navigation
      locale="en"
      logo={<a href="/en">Micael Pires</a>}
      links={[]}
      action={<button type="submit">Sign Out</button>}
      styles={CORNER_STYLES}
    />,
  );
  const bar = screen.getByRole("banner");
  const slot = within(bar).getByRole("button", { name: "Sign Out" }).parentElement!;
  expect(slot.className).toMatch(/action/);
  // The menu button never gives up its room.
  const { readFile } = await import("node:fs/promises");
  const { join } = await import("node:path");
  const sheet = await readFile(join(import.meta.dirname, "index.module.scss"), "utf8");
  const block = (name: string) => sheet.match(new RegExp(`\\n\\.${name} \\{([\\s\\S]*?)\\n\\}`))![1];
  expect(block("end")).toMatch(/min-width: 0;/);
  expect(block("action")).toMatch(/min-width: 0;/);
  expect(block("action")).toMatch(/> \* \{\s*min-width: 0;/);
  expect(block("toggle")).toMatch(/flex-shrink: 0;/);
});

test("the scrolled bar and the menu are a frosted surface dense enough to hide what scrolls under them", async () => {
  const { readFile } = await import("node:fs/promises");
  const { join } = await import("node:path");
  const sheet = await readFile(join(import.meta.dirname, "index.module.scss"), "utf8");
  for (const name of ["scrolled", "menu"]) {
    const block = sheet.match(new RegExp(`\\n\\.${name} \\{([\\s\\S]*?)\\n\\}`))![1]!;
    expect(Number(block.match(/background: shade\((\d+)%\)/)![1])).toBeGreaterThanOrEqual(94);
    expect(Number(block.match(/backdrop-filter: blur\((\d+)px\)/)![1])).toBeGreaterThanOrEqual(24);
  }
});
