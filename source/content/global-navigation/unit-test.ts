import { expect, test } from "vitest";
import { globalNavigation } from "@sharadox/sharadox-web-library/content/global-navigation";

test("Home, Portfolio, Design (owner's decision, 2027-01-01) and Legal with the privacy policy and the license", () => {
  expect(globalNavigation("en")).toEqual([
    { label: "Home", href: "/en", exact: true },
    { label: "Portfolio", href: "/en/portfolio" },
    { label: "Design", href: "/en/documentation/design" },
    {
      label: "Legal",
      items: [
        { label: "Privacy Policy", href: "/en/privacy" },
        { label: "License", href: "/en/license" },
      ],
    },
  ]);
  expect(globalNavigation("pt")[2]).toEqual({ label: "Design", href: "/pt/documentation/design" });
});
