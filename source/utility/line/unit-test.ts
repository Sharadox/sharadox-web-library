import { expect, test } from "vitest";
import { lines } from "@sharadox/sharadox-web-library/utility/line";
import { textWidth } from "@sharadox/sharadox-web-library/utility/text-width";

const NO_BREAK_SPACE = " ";
const TITLE = { size: 56, weight: 600, letterSpacing: -0.045 * 56, width: 520, most: 3, balance: true } as const;
const DESCRIPTION = { size: 22, weight: 400, width: 500, most: 3 } as const;
const LONG =
  "Uma oficina de estofos e decoração no Algarve desde 1996. Uma marca renovada, e um website bilingue feito para ser encontrado: descrito para os motores de busca e escrito para que os assistentes de IA o compreendam.";

test("sets each line as one run, its spaces no-break spaces, so satori draws even gaps", () => {
  const set = lines("one two three four five six", { size: 40, weight: 600, width: 300 });
  expect(set).toEqual(["one two three", "four five six"].map((line) => line.replaceAll(" ", NO_BREAK_SPACE)));
});

test("balances a title's lines instead of filling the first ones", () => {
  const set = lines("Luis Pires Decor Website & Rebranding", TITLE);
  expect(set).toEqual(
    ["Luis Pires", "Decor Website", "& Rebranding"].map((line) => line.replaceAll(" ", NO_BREAK_SPACE)),
  );
  const filled = lines("Luis Pires Decor Website & Rebranding", { ...TITLE, balance: false });
  expect(filled[0]!.length).toBeGreaterThan(set[0]!.length);
});

test("never leaves one word alone on the last line", () => {
  for (const text of ["Technologies that simplify the world", "A button that looks like a link everywhere"]) {
    for (const width of [200, 260, 320, 400]) {
      const set = lines(text, { size: 40, weight: 600, width });
      if (set.length > 1) expect(set.at(-1)).toContain(NO_BREAK_SPACE);
    }
  }
});

test("keeps a text of one or two words as it is", () => {
  expect(lines("  Button  ", TITLE)).toEqual(["Button"]);
  expect(lines("Privacy Policy", { ...TITLE, size: 84, letterSpacing: -0.045 * 84 })).toEqual(["Privacy", "Policy"]);
});

test("ends a text longer than its lines at a word, with an ellipsis", () => {
  const set = lines(LONG, DESCRIPTION);
  expect(set).toHaveLength(3);
  expect(set.at(-1)).toMatch(/[^\s,.:;–—-]…$/);
  const words = LONG.split(" ");
  const shown = set.join(" ").replaceAll(NO_BREAK_SPACE, " ").slice(0, -1).split(" ");
  // Every word shown is whole: the text up to the ellipsis is the text's first words.
  expect(shown).toEqual(
    words.slice(0, shown.length).map((word, index) => (index === shown.length - 1 ? word.replace(/[,.:]$/, "") : word)),
  );
  for (const line of set) expect(textWidth(line, DESCRIPTION)).toBeLessThanOrEqual(500);
});

test("drops words from the last line until the ellipsis fits", () => {
  const set = lines("aaaa bbbb cccc dddd eeee ffff", { size: 10, weight: 400, width: 38, most: 1 });
  expect(set).toHaveLength(1);
  expect(textWidth(set[0]!, { size: 10, weight: 400 })).toBeLessThanOrEqual(38);
  expect(set[0]).toMatch(/…$/);
});
