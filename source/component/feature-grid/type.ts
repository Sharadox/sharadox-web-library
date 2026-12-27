import type { IconName } from "@sharadox/icon-web-library/icon/type";

/** One feature: its icon, its name and its sentence. */
export interface FeatureGridItem {
  key: string;
  icon: IconName;
  title: string;
  text: string;
}

export interface FeatureGridProperties {
  items: readonly FeatureGridItem[];
  /** The list's accessible name (the section's title). */
  label: string;
  /** The key of a feature to stand out (a warning). */
  emphasized?: string;
}
