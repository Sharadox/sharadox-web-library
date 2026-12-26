import type { Translated } from "@sharadox/sharadox-web-library/content/locale/type";

/**
 * The names of the header logo's links: the owner's ("Sharadox Home") and, on a product's site, the product's
 * ("Sharadox Calendar Home", from the product's full name).
 */
export const LOGO = {
  home: { en: "Sharadox Home", pt: "Página Inicial da Sharadox" },
  productHome: (name: string): Translated => ({ en: `${name} Home`, pt: `Página Inicial do ${name}` }),
} as const;
