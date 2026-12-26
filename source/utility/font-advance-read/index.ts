/** Every character a share card's lines are measured for: printable Latin-1 and Latin Extended-A, and typographic marks. */
export const FONT_ADVANCE_CHARACTERS = [
  ...Array.from({ length: 0x7f - 0x20 }, (_, index) => String.fromCharCode(0x20 + index)),
  ...Array.from({ length: 0x180 - 0xa0 }, (_, index) => String.fromCharCode(0xa0 + index)),
  ..."–—‘’“”…·•€",
].join("");

/**
 * A TrueType font's advance widths (thousandths of an em on a 1000 grid) for `FONT_ADVANCE_CHARACTERS`, read from its
 * `cmap` (format 4) and `hmtx` tables; characters the font lacks are left out. `font-advance:build` writes the
 * library's Geist advances (`content/font-advance`) with it, so a share card can break its lines itself.
 *
 * @example
 * fontAdvanceRead(readFileSync("Geist-Regular.ttf")).A; // 668
 */
export function fontAdvanceRead(font: Uint8Array): Record<string, number> {
  const view = new DataView(font.buffer, font.byteOffset, font.byteLength);
  const tables = new Map<string, number>();
  for (let index = 0; index < view.getUint16(4); index++) {
    const record = 12 + 16 * index;
    tables.set(String.fromCharCode(...font.subarray(record, record + 4)), view.getUint32(record + 8));
  }
  const cmap = tables.get("cmap")!;
  let subtable: number | undefined;
  for (let index = 0; index < view.getUint16(cmap + 2) && subtable === undefined; index++) {
    const offset = cmap + view.getUint32(cmap + 8 + 8 * index);
    if (view.getUint16(offset) === 4) subtable = offset;
  }
  if (subtable === undefined) throw new Error("The font has no format 4 character map.");
  const segmentsTwice = view.getUint16(subtable + 6);
  const ends = subtable + 14;
  const starts = ends + segmentsTwice + 2;
  const deltas = starts + segmentsTwice;
  const ranges = deltas + segmentsTwice;
  const glyph = (code: number) => {
    for (let index = 0; index < segmentsTwice / 2; index++) {
      const start = view.getUint16(starts + 2 * index);
      if (code < start || code > view.getUint16(ends + 2 * index)) continue;
      const delta = view.getInt16(deltas + 2 * index);
      const range = view.getUint16(ranges + 2 * index);
      if (!range) return (code + delta) & 0xffff;
      const mapped = view.getUint16(ranges + 2 * index + range + 2 * (code - start));
      return mapped && (mapped + delta) & 0xffff;
    }
    return 0;
  };
  const metrics = view.getUint16(tables.get("hhea")! + 34);
  const hmtx = tables.get("hmtx")!;
  const advances: Record<string, number> = {};
  for (const character of FONT_ADVANCE_CHARACTERS) {
    const found = glyph(character.charCodeAt(0));
    if (found) advances[character] = view.getUint16(hmtx + 4 * Math.min(found, metrics - 1));
  }
  return advances;
}
