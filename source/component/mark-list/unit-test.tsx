// @vitest-environment happy-dom
import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { MarkList } from "@sharadox/sharadox-web-library/component/mark-list";

afterEach(cleanup);

test("a plain list, each line with its mark, and a word for the mark where it means something", () => {
  render(
    <MarkList
      label="Threats"
      items={[
        { text: "A leaked database", icon: "check", mark: "Protected" },
        { text: "Malware on your device", icon: "close", mark: "Not Protected" },
      ]}
    />,
  );
  const items = within(screen.getByRole("list", { name: "Threats" })).getAllByRole("listitem");
  expect(items.map((item) => item.textContent)).toEqual([
    "Protected: A leaked database",
    "Not Protected: Malware on your device",
  ]);
  expect(items[0]!.querySelector("svg")).toBeTruthy();
});

test("without a word, the mark is only decoration", () => {
  render(<MarkList label="Seen" items={[{ text: "Your sign-in data", icon: "eye" }]} />);
  expect(screen.getByRole("listitem").textContent).toBe("Your sign-in data");
});
