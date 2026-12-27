// @vitest-environment happy-dom
import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { FeatureGrid } from "@sharadox/sharadox-web-library/component/feature-grid";

afterEach(cleanup);

const ITEMS = [
  { key: "a", icon: "key", title: "Passwords", text: "Every password." },
  { key: "b", icon: "lock", title: "Notes", text: "Anything you write." },
] as const;

test("a list of features, each with its icon, its name as a heading and its sentence", () => {
  render(<FeatureGrid items={ITEMS} label="What is encrypted" />);
  const list = screen.getByRole("list", { name: "What is encrypted" });
  const items = within(list).getAllByRole("listitem");
  expect(items).toHaveLength(2);
  expect(within(items[0]!).getByRole("heading", { level: 3 }).textContent).toBe("Passwords");
  expect(within(items[0]!).getByText("Every password.")).toBeTruthy();
  expect(items[0]!.querySelector("svg")).toBeTruthy();
});

test("a warning stands out from the rest", () => {
  render(<FeatureGrid items={ITEMS} label="L" emphasized="b" />);
  const [first, second] = screen.getAllByRole("listitem");
  expect(first!.dataset.emphasized).toBeUndefined();
  expect(second!.dataset.emphasized).toBe("true");
});
