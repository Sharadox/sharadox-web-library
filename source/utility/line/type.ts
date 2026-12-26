import type { TextWidthOptions } from "@sharadox/sharadox-web-library/utility/text-width/type";

/** How a text is set into lines. */
export interface LineOptions extends TextWidthOptions {
  /** The widest a line may be, in pixels. */
  width: number;
  /** The most lines; past them the text ends at a word with an ellipsis. */
  most?: number;
  /** Balanced (lines of about the same length, like `text-wrap: balance`); otherwise as many words per line as fit. */
  balance?: boolean;
}
