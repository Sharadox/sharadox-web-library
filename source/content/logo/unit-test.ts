import { expect, test } from "vitest";
import { LOGO } from "@sharadox/sharadox-web-library/content/logo";

test("names the owner's link and a product's, in both languages", () => {
  expect(LOGO.home).toEqual({ en: "Sharadox Home", pt: "Página Inicial da Sharadox" });
  expect(LOGO.productHome("Sharadox Calendar")).toEqual({
    en: "Sharadox Calendar Home",
    pt: "Página Inicial do Sharadox Calendar",
  });
});
