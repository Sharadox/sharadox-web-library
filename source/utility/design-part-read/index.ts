import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const IMPORT = /["']@sharadox\/sharadox-design-web-library\/([a-z-]+)(\/[a-z-]+)?["']/g;
const STYLE_USE = /@use\s+["']([a-z-]+)["']/g;

/**
 * What each piece of the design system is built from, read from its published files (`distribution/` of
 * `@sharadox/sharadox-design-web-library`): the pieces its code imports and its style `@use`s, once each, in the
 * order they come (never itself, a type or Sass's own modules). `/documentation/design` links each piece's page to these.
 *
 * @example
 * designPartRead("node_modules/@sharadox/sharadox-design-web-library/distribution").button; // ["box", "button-default", "form-context"]
 */
export function designPartRead(folder: string): Record<string, string[]> {
  const pieces = readdirSync(folder)
    .filter((name) => statSync(join(folder, name)).isDirectory())
    .sort();
  const known = new Set(pieces);
  const read = (piece: string, file: string) =>
    existsSync(join(folder, piece, file)) ? readFileSync(join(folder, piece, file), "utf8") : "";
  return Object.fromEntries(
    pieces.map((piece) => {
      const found = [
        ...[...read(piece, "index.js").matchAll(IMPORT)].filter((match) => !match[2]).map((match) => match[1]!),
        ...[read(piece, "index.module.scss"), read(piece, "_index.scss")].flatMap((style) =>
          [...style.matchAll(STYLE_USE)].map((match) => match[1]!),
        ),
      ];
      return [piece, [...new Set(found)].filter((part) => part !== piece && known.has(part))];
    }),
  );
}

/**
 * The pieces a site uses: those it imports (`roots`) and, through them, every piece they are built from, in
 * alphabetical order.
 *
 * @example
 * designPieces({ a: ["b"], b: [], c: [] }, ["a"]); // ["a", "b"]
 */
export function designPieces(parts: Record<string, readonly string[]>, roots: readonly string[]): string[] {
  const found = new Set<string>();
  const visit = (piece: string) => {
    if (found.has(piece)) return;
    found.add(piece);
    parts[piece]!.forEach(visit);
  };
  roots.forEach(visit);
  return [...found].sort();
}
