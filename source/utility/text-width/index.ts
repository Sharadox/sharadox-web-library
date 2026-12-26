import { FONT_ADVANCE } from "@sharadox/sharadox-web-library/content/font-advance";
import type { TextWidthOptions } from "@sharadox/sharadox-web-library/utility/text-width/type";

/** The advance of a character Geist lacks, in thousandths of an em: wide, so lines break early rather than late. */
const MISSING_ADVANCE = 600;

/**
 * A text's width in pixels set in Geist, from its advances (`content/font-advance`). Kerning is left out, so it comes
 * out a little wide: lines measured with it break early, never late.
 *
 * @example
 * textWidth("Sharadox", { size: 56, weight: 600, letterSpacing: -2.52 });
 */
export function textWidth(text: string, { size, weight, letterSpacing = 0 }: TextWidthOptions) {
  const advances: Readonly<Record<string, number>> = FONT_ADVANCE[weight];
  let width = 0;
  for (const character of text) width += ((advances[character] ?? MISSING_ADVANCE) * size) / 1000 + letterSpacing;
  return width;
}
