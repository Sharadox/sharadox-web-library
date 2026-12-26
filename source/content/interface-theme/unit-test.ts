import { expect, test } from "vitest";
import { INTERFACE_THEME } from "@sharadox/sharadox-web-library/content/interface-theme";

test("dresses the interface pieces in the site's own custom properties, so they follow every color style", () => {
  expect(INTERFACE_THEME.background).toBe("var(--background)");
  expect(INTERFACE_THEME.text).toBe("var(--foreground)");
  expect(INTERFACE_THEME.accent).toBe("var(--foreground)");
  expect(INTERFACE_THEME.accentText).toBe("var(--background)");
  // Pill buttons as sharadox.com's.
  expect(INTERFACE_THEME.buttonRadius).toBe("99px");
  expect(INTERFACE_THEME.font).toContain("var(--font-geist-sans)");
});
