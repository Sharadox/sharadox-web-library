import type { Translated } from "@sharadox/sharadox-web-library/content/locale/type";

/** A Rule of Sharadox accounts: its identifier (stored, kebab-case), its Ban (null: permanent) and its words. */
export interface AccountRule {
  identifier: string;
  /** How long the Ban for breaking it lasts, in seconds; null: a permanent Ban. */
  banSeconds: number | null;
  title: Translated;
  description: Translated;
}
