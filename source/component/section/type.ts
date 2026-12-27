import type { ReactNode } from "react";

export interface SectionProperties {
  id?: string;
  className?: string;
  /** Inner padding; off for sections whose cells run edge to edge. */
  padded?: boolean;
  /** "+" marks on the top corners, where the section's line meets the side rails. */
  crosses?: boolean;
  /** The id of the heading that names the section (`aria-labelledby`), making it a region of the page. */
  labelledBy?: string;
  children?: ReactNode;
}
