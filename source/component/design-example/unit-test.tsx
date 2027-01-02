import { act, cleanup, render } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { DesignExample } from "@sharadox/sharadox-web-library/component/design-example";
import { DESIGN_SOURCE } from "@sharadox/sharadox-web-library/content/design-source";

vi.mock("next/navigation", () => ({
  usePathname: () => "/en/documentation/design",
  useRouter: () => ({ push: vi.fn() }),
}));

beforeEach(() => {
  localStorage.clear();
  vi.stubGlobal("matchMedia", () => ({ matches: true, addEventListener: () => {}, removeEventListener: () => {} }));
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

test.each(Object.keys(DESIGN_SOURCE))("%s has a live example that shows something", (piece) => {
  const { container } = render(<DesignExample locale="en" piece={piece} />);
  act(() => {});
  const example = container.querySelector(`[data-design-example="${piece}"]`)!;
  expect(example).toBeTruthy();
  expect(example.childElementCount + (example.textContent?.length ?? 0)).toBeGreaterThan(0);
});

test("a piece it doesn't know shows nothing", () => {
  const { container } = render(<DesignExample locale="en" piece="missing" />);
  expect(container.innerHTML).toBe("");
});

test.each(Object.keys(DESIGN_SOURCE))(
  "%s: every control of its example answers a press and the keyboard's focus",
  async (piece) => {
    vi.useFakeTimers();
    const { container } = render(<DesignExample locale="en" piece={piece} />);
    const example = container.querySelector(`[data-design-example="${piece}"]`)!;
    // Twice: on, then back (a switch, a counter, a shown panel).
    for (let round = 0; round < 2; round += 1)
      for (const control of [...document.querySelectorAll("button, [role=switch], [role=radio], a")]) {
        await act(async () => {
          (control as HTMLElement).focus();
          (control as HTMLElement).click();
        });
      }
    // The timers the examples start (a lock lifting itself after 3 seconds) run out; a floating pointer keeps following.
    await act(async () => vi.advanceTimersByTime(3500));
    expect(example.isConnected).toBe(true);
    vi.useRealTimers();
  },
);

test("the screen panel's example closes by Escape, the remembered value reads what was kept, and focus tells a pointer's from the keyboard's", async () => {
  const panel = render(<DesignExample locale="en" piece="screen-panel" />);
  await act(async () => panel.getByRole("button", { name: "Open" }).click());
  expect(panel.getByRole("dialog")).toBeTruthy();
  await act(async () => {
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
  });
  expect(panel.queryByRole("dialog")?.hasAttribute("data-leaving") ?? true).toBe(true);
  cleanup();
  localStorage.setItem("design-example-pressed", "4");
  const remembered = render(<DesignExample locale="en" piece="remembered-value" />);
  act(() => {});
  expect(remembered.container.textContent).toContain("4");
  cleanup();
  const focus = render(<DesignExample locale="en" piece="focus-source" />);
  const button = focus.getByRole("button");
  await act(async () => {
    button.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true }));
    button.focus();
  });
  expect(focus.container.textContent).toContain("// true");
});
