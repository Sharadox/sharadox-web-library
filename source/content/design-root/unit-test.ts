import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "vitest";
import { DESIGN_ROOTS } from "@sharadox/sharadox-web-library/content/design-root";

/** Every file of the library's code but its tests, the design system's examples (showing every piece on purpose), its lists
 * and the libraries' documentation (naming every module). */
function sources(folder: string): string[] {
  return readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
    const path = join(folder, entry.name);
    if (entry.isDirectory())
      return [
        "design-example",
        "design-source",
        "design-root",
        "design-part-read",
        "design-example-read",
        "documentation-source",
      ].includes(entry.name)
        ? []
        : sources(path);
    return /\.tsx?$/.test(entry.name) && !/test\.tsx?$/.test(entry.name) ? [path] : [];
  });
}

test("the design system pieces sharadox.com imports: every one the library's code imports, and the site's own", () => {
  const imported = new Set(
    sources(join(process.cwd(), "source")).flatMap((file) =>
      [...readFileSync(file, "utf8").matchAll(/@sharadox\/sharadox-design-web-library\/([a-z-]+)["/]/g)].map(
        (match) => match[1]!,
      ),
    ),
  );
  // The site imports InterfaceStyle itself, in its layout's head.
  expect([...DESIGN_ROOTS].sort()).toEqual([...imported, "interface-style"].sort());
});
