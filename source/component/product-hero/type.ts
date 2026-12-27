import type { ReactNode } from "react";

/** A link of the first screen: its words and where it leads. */
export interface ProductHeroLink {
  label: string;
  href: string;
}

export interface ProductHeroProperties {
  /** The small label above the title: what kind of product it is. */
  eyebrow: string;
  /** The product's promise: the page's one main heading. */
  title: string;
  /** A sentence or two under the title. */
  description: string;
  /** The main way on (Open Credentials: sign in on the account site, coming back here). */
  primary: ProductHeroLink;
  /** A second, quieter way on (How It Works). */
  secondary?: ProductHeroLink;
  /** A short line under the links (Free for now). */
  note?: string;
  /** A decorative picture beside the words (the product's icon); hidden from assistive technology. */
  visual?: ReactNode;
}
