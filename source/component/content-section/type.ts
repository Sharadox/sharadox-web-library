import type { ReactNode } from "react";

export interface ContentSectionProperties {
  /** The section's anchor; its heading's id is `<id>-heading`. */
  id: string;
  eyebrow: string;
  /** The section's heading, which names it. */
  title: string;
  /** The sentence under the heading saying what the section is about. */
  description: string;
  /** The section's content, edge to edge between the rails (a grid, a list). */
  children: ReactNode;
}
