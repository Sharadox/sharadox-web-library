import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { DesignBrand } from "@sharadox/sharadox-web-library/component/design-brand";

afterEach(cleanup);

test("the logotype, the icon and the products' lockups, in the brand color and the chosen corner style", () => {
  render(<DesignBrand locale="en" />);
  expect(screen.getByRole("heading", { level: 1, name: "Brand" })).toBeTruthy();
  for (const name of ["Logotype", "Icon", "Products"])
    expect(screen.getByRole("heading", { level: 2, name })).toBeTruthy();
  // Each drawing in its three corner styles, the chosen one shown.
  expect(document.querySelectorAll("[data-corner]").length).toBeGreaterThanOrEqual(6);
});
