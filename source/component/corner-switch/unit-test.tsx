import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { installBrowserEnvironment } from "@sharadox/test-web-library/browser-environment";
import { CORNER_STYLES, STYLES } from "@sharadox/sharadox-web-library/content/style";
import { CornerSwitch } from "@sharadox/sharadox-web-library/component/corner-switch";

beforeEach(() => installBrowserEnvironment());
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  localStorage.clear();
});

test("picks the corner style, rounded at first, and remembers it", async () => {
  render(<CornerSwitch locale="en" configuration={CORNER_STYLES} className="mine" />);
  const group = screen.getByRole("radiogroup", { name: "Corners" });
  expect(group.className).toContain("mine");
  const radios = screen.getAllByRole("radio");
  expect(radios.map((radio) => radio.getAttribute("aria-label"))).toEqual(["Square", "Rounded", "Circle"]);
  expect(screen.getByRole("radio", { name: "Rounded" }).getAttribute("aria-checked")).toBe("true");
  await act(async () => screen.getByRole("radio", { name: "Circle" }).click());
  expect(screen.getByRole("radio", { name: "Circle" }).getAttribute("aria-checked")).toBe("true");
  expect(document.documentElement.dataset.styleCorner).toBe("circle");
  expect(localStorage.getItem("style-corner")).toContain("circle");
});

test("names itself in Portuguese, and draws nothing for a configuration without corners", () => {
  render(<CornerSwitch locale="pt" configuration={CORNER_STYLES} />);
  expect(screen.getByRole("radiogroup", { name: "Cantos" })).toBeTruthy();
  expect(screen.getByRole("radio", { name: "Redondo" })).toBeTruthy();
  cleanup();
  const { container } = render(<CornerSwitch locale="en" configuration={STYLES} />);
  expect(container.innerHTML).toBe("");
});

test("the corner styles keep Sharadox's color styles as they are", () => {
  expect(CORNER_STYLES.groups[0]).toBe(STYLES.groups[0]);
  expect(CORNER_STYLES.groups.map((group) => group.name)).toEqual(["color", "corner"]);
});
