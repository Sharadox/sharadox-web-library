import { expect, test } from "vitest";
import { DESIGN_SOURCE } from "@sharadox/sharadox-web-library/content/design-source";
import { DOCUMENTATION_INDEX } from "@sharadox/sharadox-web-library/content/documentation-index";
import { documentationNavigation } from "@sharadox/sharadox-web-library/content/local-navigation";

test("the documentation's local navigation: its overview, the design system's submenu, then each library's", () => {
  const items = documentationNavigation("en");
  expect(items[0]).toEqual({ label: "Overview", href: "/en/documentation", icon: "home" });
  expect(items.slice(1).map((item) => item.label)).toEqual([
    "Design",
    "icon-web-library",
    "sharadox-brand-web-library",
    "sharadox-web-library",
    "library-build-web-library",
  ]);
  expect(documentationNavigation("pt")[0]!.label).toBe("Visão Geral");
});

test("the design system's submenu: its overview, guide, colors, fonts, icons and brand, then each group of pieces, then its other modules", () => {
  const design = documentationNavigation("en")[1]!.items!;
  expect(design.slice(0, 6)).toEqual([
    { label: "Overview", href: "/en/documentation/design", icon: "home" },
    { label: "Guide", href: "/en/documentation/design/guide", icon: "document-check" },
    { label: "Colors", href: "/en/documentation/design/color", icon: "sun" },
    { label: "Fonts", href: "/en/documentation/design/font", icon: "align-left" },
    { label: "Icons", href: "/en/documentation/design/icon", icon: "grip" },
    { label: "Brand", href: "/en/documentation/design/brand", icon: "tag" },
  ]);
  expect(design.slice(6).map((item) => item.label)).toEqual([
    "Layout",
    "Controls",
    "Floating",
    "Communication",
    "Foundation",
    "More Modules",
  ]);
  const layout = design[6]!.items!;
  expect(layout).toContainEqual({ label: "Screen Panel", href: "/en/documentation/design/component/screen-panel" });
  // Every piece is in exactly one group, in alphabetical order inside it.
  const pieces = design.slice(6, 11).flatMap((group) => group.items!.map((item) => item.href));
  expect(pieces.sort()).toEqual(
    Object.keys(DESIGN_SOURCE)
      .map((piece) => `/en/documentation/design/component/${piece}`)
      .sort(),
  );
  expect(layout.map((item) => item.label)).toEqual(layout.map((item) => item.label).sort());
  // Every other module of the design system has its own page.
  const more = design[11]!.items!;
  expect(more.map((item) => item.label)).toEqual(
    DOCUMENTATION_INDEX["sharadox-design-web-library"].modules.filter((module) => !(module in DESIGN_SOURCE)),
  );
  expect(more[0]!.href).toBe(`/en/documentation/design/${more[0]!.label}`);
});

test("a library's submenu: its overview, then its modules, those in folders grouped by folder", () => {
  const [, , icon, , website] = documentationNavigation("en");
  expect(icon!.items![0]).toEqual({ label: "Overview", href: "/en/documentation/icon-web-library", icon: "home" });
  expect(icon!.items!.slice(1)).toEqual(
    DOCUMENTATION_INDEX["icon-web-library"].modules.map((module) => ({
      label: module,
      href: `/en/documentation/icon-web-library/${module}`,
    })),
  );
  expect(website!.items!.slice(1).map((item) => item.label)).toEqual(["action", "component", "content", "utility"]);
  expect(website!.items![2]!.items).toContainEqual({
    label: "logo",
    href: "/en/documentation/sharadox-web-library/component/logo",
  });
});
