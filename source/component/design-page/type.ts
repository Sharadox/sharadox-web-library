import type { ReactNode } from "react";

export interface DesignPageProperties {
  title: ReactNode;
  /** What the page is, in a sentence, under its title. */
  description: ReactNode;
  children: ReactNode;
}
