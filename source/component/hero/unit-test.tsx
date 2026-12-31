import { cleanup, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, expect, test, vi } from "vitest";
import { beginSoftNavigation } from "@sharadox/web-library/navigation/soft-navigation";

vi.mock("@sharadox/globe-web-library/globe", () => ({ Globe: () => <div data-testid="globe" /> }));
const { Hero } = await import("@sharadox/sharadox-web-library/component/hero");
afterEach(cleanup);

test("its first screen is in the page as sent: the entrance plays in CSS, never waiting for scripts", () => {
  const html = renderToString(<Hero locale="en" />);
  // Hidden until a script runs, the largest text on the first screen would be painted seconds late on a phone.
  expect(html).not.toMatch(/opacity:\s*0/);
  expect(html).not.toContain("110%");
  expect(html).toContain("One studio for your whole brand");
  expect(html).not.toContain("data-settled");
  // In the one layout it runs edge to edge between the column's lines.
  expect(html).toContain("data-full-bleed");
});

test("after a language switch it shows at once, without replaying its entrance", () => {
  beginSoftNavigation();
  render(<Hero locale="pt" />);
  beginSoftNavigation(0);
  expect(screen.getByRole("heading", { level: 1 }).closest("section")!.hasAttribute("data-settled")).toBe(true);
});
