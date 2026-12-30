import { expect, test } from "vitest";
import { homeOutline } from "@sharadox/sharadox-web-library/content/home-outline";

test("the home page's sections, each leading to its element, in the page's language", () => {
  expect(homeOutline("en").map((each) => each.id)).toEqual([
    "about",
    "services",
    "capabilities",
    "portfolio",
    "process",
    "faq",
    "contact",
  ]);
  expect(homeOutline("pt")[0]).toEqual({ id: "about", label: "Sobre", level: 2 });
});
