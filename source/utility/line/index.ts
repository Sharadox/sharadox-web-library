import type { LineOptions } from "@sharadox/sharadox-web-library/utility/line/type";
import { textWidth } from "@sharadox/sharadox-web-library/utility/text-width";

const NO_BREAK_SPACE = " ";

/** Words set into lines no wider than `width`, as many per line as fit. */
function fill(words: readonly string[], width: number, options: LineOptions) {
  const set: string[] = [];
  let line = "";
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (line && textWidth(next, options) > width) {
      set.push(line);
      line = word;
    } else line = next;
  }
  set.push(line);
  return set;
}

/**
 * A text broken into lines that satori draws exactly: each line is one run, its spaces no-break spaces. Satori measures
 * each word apart without Geist's kerning, then draws the line with it, so the gaps between words come out uneven
 * ("estofos  e", "Website  &"); one run per line is measured as it is drawn. The last two words stay together (no line
 * ends a text with one word alone), and a text longer than `most` lines ends at a word with an ellipsis.
 *
 * @example
 * lines("Luis Pires Decor Website & Rebranding", { size: 56, weight: 600, letterSpacing: -2.52, width: 520, balance: true });
 * // ["Luis Pires", "Decor Website", "& Rebranding"] (with no-break spaces)
 */
export function lines(text: string, options: LineOptions): string[] {
  const { width, most = Infinity, balance = false } = options;
  const words = text.trim().split(/\s+/);
  // The last two words as one, so the last line never holds one word alone.
  if (words.length > 2) words.splice(-2, 2, `${words.at(-2)}${NO_BREAK_SPACE}${words.at(-1)}`);
  let set = fill(words, width, options);
  if (set.length > most) {
    // Too long: as many words as fit in `most` lines, ending with an ellipsis.
    set = set.slice(0, most);
    let last = set[most - 1]!;
    while (textWidth(`${last}…`, options) > width && last.includes(" ")) last = last.slice(0, last.lastIndexOf(" "));
    set[most - 1] = `${last.replace(/[\s,.:;–—-]+$/, "")}…`;
  } else if (balance && set.length > 1) {
    // Balanced: the narrowest width that still sets the text in as many lines.
    let low = 0;
    let high = width;
    while (high - low > 1) {
      const middle = (low + high) / 2;
      if (fill(words, middle, options).length > set.length) low = middle;
      else high = middle;
    }
    set = fill(words, high, options);
  }
  return set.map((line) => line.replaceAll(" ", NO_BREAK_SPACE));
}
