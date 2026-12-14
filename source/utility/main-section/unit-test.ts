import { expect, test } from "vitest";
import { mainSection } from "@sharadox/sharadox-web-library/utility/main-section";

test("a page under a main section with its name in the brand belongs to it, by its first path segment", () => {
  expect(mainSection("/portfolio/luis-pires-decor-website-and-rebranding")).toBe("portfolio");
  expect(mainSection("/portfolio")).toBe("portfolio");
  expect(mainSection("/design/button")).toBe("design");
});

test("the home page and the pages outside a main section have none", () => {
  expect(mainSection("")).toBeUndefined();
  expect(mainSection("/")).toBeUndefined();
  expect(mainSection("/license")).toBeUndefined();
  expect(mainSection("/privacy")).toBeUndefined();
  expect(mainSection("/portfolios")).toBeUndefined();
  // Only the brand's own keys: nothing inherited from Object.
  expect(mainSection("/constructor")).toBeUndefined();
});
