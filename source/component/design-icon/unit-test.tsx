import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { ICON_PATHS } from "@sharadox/icon-web-library/icon-path";
import { DesignIcon } from "@sharadox/sharadox-web-library/component/design-icon";

afterEach(cleanup);

test("every icon, drawn, with its name", () => {
  render(<DesignIcon locale="en" />);
  expect(screen.getByRole("heading", { level: 1, name: "Icons" })).toBeTruthy();
  const items = screen.getAllByRole("listitem");
  expect(items).toHaveLength(Object.keys(ICON_PATHS).length);
  expect(items.map((item) => item.textContent)).toEqual(Object.keys(ICON_PATHS));
  expect(items[0]!.querySelector("svg")).toBeTruthy();
  expect(screen.getByText("email-open")).toBeTruthy();
});
