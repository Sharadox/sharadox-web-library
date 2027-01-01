import { expect, test } from "vitest";
import { DESIGN_SOURCE } from "@sharadox/sharadox-web-library/content/design-source";
import { designNavigation } from "@sharadox/sharadox-web-library/content/local-navigation";

test("the design system's local navigation: the overview, the colors, fonts, icons and brand, then each group of pieces a submenu", () => {
  const items = designNavigation("en");
  expect(items.slice(0, 5)).toEqual([
    { label: "Overview", href: "/en/design", icon: "home" },
    { label: "Colors", href: "/en/design/color", icon: "sun" },
    { label: "Fonts", href: "/en/design/font", icon: "align-left" },
    { label: "Icons", href: "/en/design/icon", icon: "grip" },
    { label: "Brand", href: "/en/design/brand", icon: "tag" },
  ]);
  expect(items.slice(5).map((item) => item.label)).toEqual([
    "Layout",
    "Controls",
    "Floating",
    "Communication",
    "Foundation",
  ]);
  const layout = items[5]!.items!;
  expect(layout).toContainEqual({ label: "Screen Panel", href: "/en/design/component/screen-panel" });
  // Every piece is in exactly one group, in alphabetical order inside it.
  const all = items.slice(5).flatMap((group) => group.items!.map((item) => item.href));
  expect(all.sort()).toEqual(
    Object.keys(DESIGN_SOURCE)
      .map((piece) => `/en/design/component/${piece}`)
      .sort(),
  );
  expect(layout.map((item) => item.label)).toEqual(layout.map((item) => item.label).sort());
  expect(designNavigation("pt")[2]!.label).toBe("Tipos de Letra");
});
