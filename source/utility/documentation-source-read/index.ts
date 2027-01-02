import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { Documentation } from "@sharadox/library-build-web-library/documentation-read/type";
import type { DocumentationIndexEntry } from "@sharadox/sharadox-web-library/utility/documentation-source-read/type";

/**
 * Each library's documentation (its `documentation.json`, written from its JSDoc by library-build-web-library's
 * `documentation-generate`), by repository: an installed package's from `node_modules`, the package's own (the one
 * at `root`) from its root. Throws for a library installed without one.
 *
 * @example
 * documentationSourceRead(".", ["icon-web-library"])["icon-web-library"].name; // "@sharadox/icon-web-library"
 */
export function documentationSourceRead(root: string, repositories: readonly string[]): Record<string, Documentation> {
  const own = (JSON.parse(readFileSync(join(root, "package.json"), "utf8")) as { name: string }).name;
  return Object.fromEntries(
    repositories.map((repository) => {
      const name = `@sharadox/${repository}`;
      const file =
        name === own ? join(root, "documentation.json") : join(root, "node_modules", name, "documentation.json");
      if (!existsSync(file)) {
        throw new Error(`${repository} has no documentation.json: install a version written by documentation-generate`);
      }
      return [repository, JSON.parse(readFileSync(file, "utf8")) as Documentation];
    }),
  );
}

/**
 * The libraries' documentation reduced to what the navigation draws (their name, description and modules' names),
 * so the browser never downloads the whole reference.
 *
 * @example
 * documentationIndex(source)["icon-web-library"].modules; // ["brand-icon", "brand-icon-path", …]
 */
export function documentationIndex(source: Record<string, Documentation>): Record<string, DocumentationIndexEntry> {
  return Object.fromEntries(
    Object.entries(source).map(([repository, { name, description, modules }]) => [
      repository,
      { name, description, modules: modules.map((module) => module.name) },
    ]),
  );
}
