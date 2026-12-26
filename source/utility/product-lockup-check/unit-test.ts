import { expect, test } from "vitest";
import { hasProductLockup } from "@sharadox/sharadox-web-library/utility/product-lockup-check";

test("only Sharadox's products with a header icon carry a lockup: Calendar and Credentials", () => {
  expect(hasProductLockup("calendar")).toBe(true);
  expect(hasProductLockup("credentials")).toBe(true);
  expect(hasProductLockup("account")).toBe(false);
  expect(hasProductLockup("portfolio")).toBe(false);
  expect(hasProductLockup(undefined)).toBe(false);
});
