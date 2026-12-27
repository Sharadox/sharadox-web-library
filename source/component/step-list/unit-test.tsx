// @vitest-environment happy-dom
import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { StepList } from "@sharadox/sharadox-web-library/component/step-list";

afterEach(cleanup);

test("steps in their order, each numbered, named and explained", () => {
  render(
    <StepList
      label="The keys"
      steps={[
        { key: "one", title: "First Key", text: "Made on your device." },
        { key: "two", title: "Second Key", text: "Locked by the first." },
      ]}
    />,
  );
  const list = screen.getByRole("list", { name: "The keys" });
  expect(list.tagName).toBe("OL");
  const items = within(list).getAllByRole("listitem");
  expect(items.map((item) => within(item).getByRole("heading", { level: 3 }).textContent)).toEqual([
    "First Key",
    "Second Key",
  ]);
  expect(within(items[1]!).getByText("02")).toBeTruthy();
  expect(within(items[1]!).getByText("Locked by the first.")).toBeTruthy();
});
