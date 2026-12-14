/** How the lines are set, to fit them. */
export interface FittedSizeOptions {
  /** The largest font size, in pixels. */
  size: number;
  /** Geist's weight: 400 or 600. */
  weight: 400 | 600;
  /** Letter spacing in em (negative to tighten). */
  tracking: number;
  /** The widest a line may be, in pixels. */
  width: number;
}
