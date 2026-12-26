import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { SHARADOX_PRODUCT_NAME } from "@sharadox/sharadox-brand-web-library/brand-drawing";
import { Logo } from "@sharadox/sharadox-web-library/component/logo";

afterEach(cleanup);

const classes = (element: Element) => [...element.children].map((child) => child.getAttribute("class"));

test("the Sharadox logotype, only decoration (the link around it names it)", () => {
  const { container } = render(<Logo />);
  const logo = container.firstElementChild!;
  expect(logo.className).toBe("logo");
  expect(logo.getAttribute("aria-hidden")).toBe("true");
  expect(classes(logo)).toEqual(["drawing logotype"]);
});

test("compact, the icon alone waits for the phone menu's width", () => {
  const { container } = render(<Logo compact />);
  const logo = container.firstElementChild!;
  expect(logo.className).toBe("logo compact");
  expect(classes(logo)).toEqual(["drawing logotype", "drawing icon"]);
});

test("a product's or main section's lockup, its name drawn by the brand", () => {
  const { container } = render(<Logo product="portfolio" compact />);
  const logo = container.firstElementChild!;
  expect(logo.className).toBe("logo compact");
  const [lockup] = logo.children;
  // The brand's lockup, sized by the logo's own class.
  expect(lockup!.classList.contains("lockup")).toBe(true);
  expect(lockup!.getAttribute("aria-hidden")).toBe("true");
  expect(lockup!.querySelector(".product")!.querySelectorAll("path")).toHaveLength(
    SHARADOX_PRODUCT_NAME.portfolio.paths.length,
  );
});
