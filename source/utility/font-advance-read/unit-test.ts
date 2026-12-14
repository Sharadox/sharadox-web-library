// @vitest-environment node
import { readFileSync } from "node:fs";
import { expect, test } from "vitest";
import { FONT_ADVANCE_CHARACTERS, fontAdvanceRead } from "@sharadox/sharadox-web-library/utility/font-advance-read";
import { FONT_ADVANCE } from "@sharadox/sharadox-web-library/content/font-advance";

const font = (name: string) => readFileSync(new URL(`../../asset/font/${name}.ttf`, import.meta.url));

test("the committed advances are the ones the library's Geist files have", () => {
  expect(fontAdvanceRead(font("Geist-Regular"))).toEqual(FONT_ADVANCE[400]);
  expect(fontAdvanceRead(font("Geist-SemiBold"))).toEqual(FONT_ADVANCE[600]);
});

test("covers the Latin letters cards set, Portuguese's included, and typographic marks", () => {
  for (const character of "AzÁãçõé–—…€ ") expect(FONT_ADVANCE_CHARACTERS).toContain(character);
  expect(FONT_ADVANCE_CHARACTERS).not.toContain("\u007f");
});

/** A font with only what the reader looks at: a character map (a format 6 one first, then format 4), hhea, hmtx. */
function syntheticFont({ format4 = true } = {}) {
  // Three segments: A–B by delta (glyphs 1, 2), a–c through the glyph array (5, none, 6), and the closing 0xFFFF.
  const segments = [
    { start: 0x41, end: 0x42, delta: 1 - 0x41, range: 0 },
    { start: 0x61, end: 0x63, delta: 0, range: 4 },
    { start: 0xffff, end: 0xffff, delta: 1, range: 0 },
  ];
  const glyphs = [5, 0, 6];
  const format4Table = new DataView(new ArrayBuffer(14 + 2 + segments.length * 8 + glyphs.length * 2));
  format4Table.setUint16(0, 4);
  format4Table.setUint16(6, segments.length * 2);
  segments.forEach(({ start, end, delta, range }, index) => {
    format4Table.setUint16(14 + 2 * index, end);
    format4Table.setUint16(16 + 6 + 2 * index, start);
    format4Table.setInt16(16 + 12 + 2 * index, delta);
    format4Table.setUint16(16 + 18 + 2 * index, range);
  });
  glyphs.forEach((glyph, index) => format4Table.setUint16(16 + 24 + 2 * index, glyph));
  const subtables = format4
    ? [new Uint8Array([0, 6, 0, 0]), new Uint8Array(format4Table.buffer)]
    : [new Uint8Array([0, 6, 0, 0])];
  const cmapHeader = 4 + subtables.length * 8;
  const cmap = new DataView(new ArrayBuffer(cmapHeader + subtables.reduce((sum, table) => sum + table.length, 0)));
  cmap.setUint16(2, subtables.length);
  let at = cmapHeader;
  subtables.forEach((table, index) => {
    cmap.setUint32(4 + 8 * index + 4, at);
    new Uint8Array(cmap.buffer).set(table, at);
    at += table.length;
  });
  const hhea = new DataView(new ArrayBuffer(36));
  hhea.setUint16(34, 4);
  const hmtx = new DataView(new ArrayBuffer(16));
  [500, 600, 700, 800].forEach((advance, index) => hmtx.setUint16(4 * index, advance));
  const tables = [
    ["cmap", new Uint8Array(cmap.buffer)],
    ["hhea", new Uint8Array(hhea.buffer)],
    ["hmtx", new Uint8Array(hmtx.buffer)],
  ] as const;
  const file = new Uint8Array(12 + 16 * tables.length + tables.reduce((sum, [, table]) => sum + table.length, 0));
  const view = new DataView(file.buffer);
  view.setUint16(4, tables.length);
  let offset = 12 + 16 * tables.length;
  tables.forEach(([tag, table], index) => {
    for (let letter = 0; letter < 4; letter++) view.setUint8(12 + 16 * index + letter, tag.charCodeAt(letter));
    view.setUint32(12 + 16 * index + 8, offset);
    file.set(table, offset);
    offset += table.length;
  });
  return file;
}

test("reads glyphs mapped by delta and through the glyph array, leaving out characters the font lacks", () => {
  // A and B: glyphs 1 and 2; a and c: glyphs 5 and 6, past the last metric, so its advance; b and the rest: none.
  expect(fontAdvanceRead(syntheticFont())).toEqual({ A: 600, B: 700, a: 800, c: 800 });
});

test("refuses a font without a format 4 character map", () => {
  expect(() => fontAdvanceRead(syntheticFont({ format4: false }))).toThrow("format 4");
});
