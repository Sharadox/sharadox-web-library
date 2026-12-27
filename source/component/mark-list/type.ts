import type { IconName } from "@sharadox/icon-web-library/icon/type";

/** One line of the list: its words, its mark, and the mark's meaning when it has one. */
export interface MarkListItem {
  text: string;
  icon: IconName;
  /** What the mark means ("Protected"), said before the words to assistive technology and shown beside the mark. */
  mark?: string;
}

export interface MarkListProperties {
  items: readonly MarkListItem[];
  /** The list's accessible name (the section's title). */
  label: string;
}
