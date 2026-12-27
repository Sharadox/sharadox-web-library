import Link from "next/link";
import { Icon } from "@sharadox/icon-web-library/icon";
import { Cross } from "@sharadox/sharadox-web-library/component/cross";
import { Eyebrow } from "@sharadox/sharadox-web-library/component/eyebrow";
import type { ProductHeroProperties } from "@sharadox/sharadox-web-library/component/product-hero/type";
import styles from "./index.module.scss";

/**
 * A product's first screen on its own site, in sharadox.com's grid frame: what the product is, its promise as the
 * page's one heading, a sentence, the way into the product and a quieter second link, with a decorative picture beside
 * them. Every word and link is given, so any Sharadox product's site can use it. Links stay in the same tab: Sharadox's
 * sites are one site. The entrance is CSS, so the page as sent shows it at once.
 *
 * @example
 * <ProductHero eyebrow="Password Manager" title="Your Passwords, Readable Only by You" description="…"
 *   primary={{ label: "Open Credentials", href: productSignInAddress(locale, "credentials") }} secondary={{ label: "How It Works", href: "/en/security" }} />
 */
export function ProductHero({ eyebrow, title, description, primary, secondary, note, visual }: ProductHeroProperties) {
  return (
    <section className={styles.hero}>
      <Cross corner="bottom-left" />
      <Cross corner="bottom-right" />
      <div className={styles.copy}>
        <Eyebrow className={styles.eyebrow}>{eyebrow}</Eyebrow>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.text}>{description}</p>
        <div className={styles.actions}>
          <Link href={primary.href} className={styles.primary} data-action="primary" prefetch={false}>
            {primary.label}
            <Icon name="arrow-end" className={styles.arrow} />
          </Link>
          {secondary && (
            <Link href={secondary.href} className={styles.secondary}>
              {secondary.label}
            </Link>
          )}
        </div>
        {note && <p className={styles.note}>{note}</p>}
      </div>
      {visual && (
        <div className={styles.visual} aria-hidden>
          {visual}
        </div>
      )}
    </section>
  );
}
