import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { SHARADOX_PRODUCT_ICON } from "@sharadox/sharadox-brand-web-library/brand-drawing";
import { Logo } from "@sharadox/sharadox-web-library/component/logo";

afterEach(cleanup);

const classes = (element: Element) => [...element.children].map((child) => child.getAttribute("class"));

test("the Sharadox logotype, the same at every width, only decoration (the link around it names it)", () => {
  const { container } = render(<Logo />);
  const logo = container.firstElementChild!;
  expect(logo.className).toBe("logo");
  expect(logo.getAttribute("aria-hidden")).toBe("true");
  expect(classes(logo)).toEqual(["drawing logotype"]);
});

test("a section or site that isn't a product keeps the plain logotype", () => {
  const { container } = render(<Logo product="portfolio" />);
  expect(classes(container.firstElementChild!)).toEqual(["drawing logotype"]);
});

test("a product's whole lockup: the owner's icon, the slash, the product's icon and name", () => {
  const { container } = render(<Logo product="calendar" />);
  const [lockup] = container.firstElementChild!.children;
  expect(lockup!.classList.contains("lockup")).toBe(true);
  expect(lockup!.querySelector(".icon")).not.toBeNull();
  expect(lockup!.querySelector(".separator")).not.toBeNull();
  expect(lockup!.querySelector(".glyph")!.querySelectorAll("path")).toHaveLength(
    SHARADOX_PRODUCT_ICON.calendar.paths.length,
  );
  expect(lockup!.querySelector(".product")).not.toBeNull();
});
