import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

/** An `@example` block of a documentation comment: its lines up to the next tag or the comment's end. */
const EXAMPLE = /@example\n((?: \*(?! @)(?:[^\n]*)\n)+?) \*(?:\/| @)/g;

/**
 * Each design system piece's usage examples, as its documentation writes them (the `@example` blocks of its published
 * `index.d.ts`, in order), so `/documentation/design` shows the same code the library documents; a piece that is only a style
 * (a Sass module) is used by its name (`@use "<piece>";`).
 *
 * @example
 * designExampleRead("node_modules/@sharadox/sharadox-design-web-library/distribution")["relative-time"];
 * // ['relativeTime(communication.time, Date.now(), "en"); // "5 minutes ago"']
 */
export function designExampleRead(folder: string): Record<string, string[]> {
  return Object.fromEntries(
    readdirSync(folder)
      .filter((name) => statSync(join(folder, name)).isDirectory())
      .sort()
      .map((piece) => {
        const typing = join(folder, piece, "index.d.ts");
        if (!existsSync(typing)) return [piece, [`@use "${piece}";`]];
        const examples = [...readFileSync(typing, "utf8").matchAll(EXAMPLE)].map((match) =>
          match[1]!
            .split("\n")
            .filter((line) => line !== "")
            .map((line) => line.replace(/^ \* ?/, ""))
            .join("\n")
            .trimEnd(),
        );
        return [piece, examples];
      }),
  );
}
