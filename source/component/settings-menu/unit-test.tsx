import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { CONSENT_OPEN_EVENT } from "@sharadox/consent-web-library/consent";
import { SettingsMenu } from "@sharadox/sharadox-web-library/component/settings-menu";

const push = vi.fn();
let pathname = "/en/privacy";
vi.mock("next/navigation", () => ({ usePathname: () => pathname, useRouter: () => ({ push }) }));

beforeEach(() => {
  localStorage.clear();
  pathname = "/en/privacy";
  push.mockClear();
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: query.includes("dark"),
    addEventListener: () => {},
    removeEventListener: () => {},
  }));
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  document.documentElement.removeAttribute("data-style-color");
  document.documentElement.removeAttribute("data-style-corner");
});

const open = () => fireEvent.click(screen.getByRole("button", { name: "Settings" }));
const panel = () => screen.getByRole("dialog", { name: "Settings" });

test("an outlined 32 square button opening the color, the corners, the language and the cookie settings", () => {
  render(<SettingsMenu locale="en" />);
  const button = screen.getByRole("button", { name: "Settings" });
  expect(button.getAttribute("data-variant")).toBe("outlined");
  expect(button.getAttribute("data-size")).toBe("32");
  open();
  // Each a 32 framed group of icon buttons, named by its words (in the browser's tip).
  const colors = within(panel()).getByRole("radiogroup", { name: "Color" });
  expect(colors.getAttribute("data-variant")).toBe("outlined");
  expect(colors.getAttribute("data-size")).toBe("32");
  const colorRadios = within(colors).getAllByRole("radio");
  // The owner's order and defaults (2027-01-01): White, Black, System, Black at first; Square, Rounded, Circle, Rounded.
  expect(colorRadios.map((each) => each.getAttribute("aria-label"))).toEqual(["White", "Black", "System"]);
  expect(colorRadios.map((each) => each.getAttribute("title"))).toEqual(["White", "Black", "System"]);
  expect(colorRadios.map((each) => each.textContent)).toEqual(["", "", ""]);
  expect(within(colors).getByRole("radio", { name: "Black" }).getAttribute("aria-checked")).toBe("true");
  const corners = within(panel()).getByRole("radiogroup", { name: "Corners" });
  expect(
    within(corners)
      .getAllByRole("radio")
      .map((each) => each.getAttribute("aria-label")),
  ).toEqual(["Square", "Rounded", "Circle"]);
  expect(within(corners).getByRole("radio", { name: "Rounded" }).getAttribute("aria-checked")).toBe("true");
});

test("choosing a color or corners applies it and remembers it", () => {
  render(<SettingsMenu locale="en" />);
  open();
  fireEvent.click(within(panel()).getByRole("radio", { name: "White" }));
  expect(document.documentElement.getAttribute("data-style-color")).toBe("white");
  expect(localStorage.getItem("style")).toBe("white");
  fireEvent.click(within(panel()).getByRole("radio", { name: "Square" }));
  expect(document.documentElement.getAttribute("data-style-corner")).toBe("square");
  expect(localStorage.getItem("style-corner")).toBe("square");
});

test("its words in Portuguese", () => {
  render(<SettingsMenu locale="pt" />);
  fireEvent.click(screen.getByRole("button", { name: "Definições" }));
  expect(screen.getByRole("radiogroup", { name: "Cantos" })).toBeTruthy();
  expect(screen.getByRole("radio", { name: "Sistema" })).toBeTruthy();
});

test("Cookie Settings closes the panel and opens the cookie panel", () => {
  const opened = vi.fn();
  addEventListener(CONSENT_OPEN_EVENT, opened);
  render(<SettingsMenu locale="en" />);
  open();
  fireEvent.click(within(panel()).getByRole("button", { name: "Cookie Settings" }));
  expect(opened).toHaveBeenCalled();
  expect(screen.getByRole("button", { name: "Settings" }).getAttribute("aria-expanded")).toBe("false");
  removeEventListener(CONSENT_OPEN_EVENT, opened);
});

test("choosing another language goes to this page in it, remembered; the same one does nothing", async () => {
  render(<SettingsMenu locale="en" />);
  open();
  const language = within(panel()).getByRole("combobox", { name: "Language" });
  fireEvent.click(language);
  fireEvent.click(screen.getByRole("option", { name: "English" }));
  expect(push).not.toHaveBeenCalled();
  fireEvent.click(within(panel()).getByRole("combobox", { name: "Language" }));
  await act(async () => {
    fireEvent.click(screen.getByRole("option", { name: "Português" }));
  });
  expect(push).toHaveBeenCalledWith("/pt/privacy", { scroll: false });
  expect(document.cookie).toContain("pt");
});

test("Hide Header on Scroll: a switch, off at first, remembered on this device", () => {
  render(<SettingsMenu locale="en" />);
  open();
  const toggle = within(panel()).getByRole("switch", { name: "Hide Header on Scroll" });
  expect(toggle.getAttribute("aria-checked")).toBe("false");
  fireEvent.click(toggle);
  expect(toggle.getAttribute("aria-checked")).toBe("true");
  expect(localStorage.getItem("header-hide-on-scroll")).toBe("true");
});

test("its words in Portuguese include the switch's", () => {
  render(<SettingsMenu locale="pt" />);
  fireEvent.click(screen.getByRole("button", { name: "Definições" }));
  expect(screen.getByRole("switch", { name: "Esconder o Cabeçalho ao Deslizar" })).toBeTruthy();
});

test("its color and corners show their names above them, like the language's, for sight only (each group is named)", () => {
  render(<SettingsMenu locale="en" />);
  open();
  const colors = within(panel()).getByRole("radiogroup", { name: "Color" });
  const shown = colors.previousElementSibling!;
  expect(shown.textContent).toBe("Color");
  expect(shown.getAttribute("aria-hidden")).toBe("true");
  expect(within(panel()).getByRole("radiogroup", { name: "Corners" }).previousElementSibling!.textContent).toBe(
    "Corners",
  );
});
