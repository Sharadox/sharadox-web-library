/** How a text is set, to measure it. */
export interface TextWidthOptions {
  /** Font size in pixels. */
  size: number;
  /** Geist's weight: 400 or 600. */
  weight: 400 | 600;
  /** Letter spacing in pixels, after each character (negative to tighten). */
  letterSpacing?: number;
}
