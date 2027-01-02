import { expect, test } from "vitest";
import { siteArea } from "@sharadox/sharadox-web-library/content/site-area";

test("the area with a local navigation an address after its locale belongs to, or none", () => {
  expect(siteArea("/portfolio")).toBe("portfolio");
  expect(siteArea("/portfolio/luis-pires-decor-website-and-rebranding")).toBe("portfolio");
  expect(siteArea("/privacy")).toBe("legal");
  expect(siteArea("/license")).toBe("legal");
  expect(siteArea("")).toBeUndefined();
  expect(siteArea("/portfolios")).toBeUndefined();
  expect(siteArea("/account")).toBeUndefined();
  // The documentation: its overview, the design system and every library, with every page under them.
  expect(siteArea("/documentation")).toBe("documentation");
  expect(siteArea("/documentation/design")).toBe("documentation");
  expect(siteArea("/documentation/design/component/button")).toBe("documentation");
  expect(siteArea("/documentation/icon-web-library/icon")).toBe("documentation");
  expect(siteArea("/design")).toBeUndefined();
});
