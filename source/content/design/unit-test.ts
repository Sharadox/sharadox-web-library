import { expect, test } from "vitest";
import { DESIGN, DESIGN_PIECE, designPieceName } from "@sharadox/sharadox-web-library/content/design";
import { DESIGN_SOURCE } from "@sharadox/sharadox-web-library/content/design-source";

test("every piece /design shows has its group and a sentence saying what it is, in every language; none other", () => {
  expect(Object.keys(DESIGN_PIECE).sort()).toEqual(Object.keys(DESIGN_SOURCE).sort());
  for (const { group, description } of Object.values(DESIGN_PIECE)) {
    expect(Object.keys(DESIGN.group)).toContain(group);
    expect(description.en).toMatch(/^[A-Z].+\.$/);
    expect(description.pt).toMatch(/^[A-ZÀ-Ú].+\.$/);
  }
});

test("its pages live under /design, a piece's under /design/component", () => {
  expect(DESIGN.path).toBe("/documentation/design");
  expect(Object.values(DESIGN.foundation).map((page) => page.path)).toEqual([
    "/documentation/design/color",
    "/documentation/design/font",
    "/documentation/design/icon",
    "/documentation/design/brand",
  ]);
  expect(DESIGN.component.path).toBe("/documentation/design/component");
});

test("a piece's name is its folder's words in Title Case", () => {
  expect(designPieceName("floating-pointer-place")).toBe("Floating Pointer Place");
  expect(designPieceName("box")).toBe("Box");
});
