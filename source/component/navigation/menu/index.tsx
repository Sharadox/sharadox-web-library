"use client";
import { SectionLink } from "@sharadox/scroll-web-library/section-link";
import { AnimatePresence, motion } from "motion/react";
import { twoDigits } from "@sharadox/web-library/text/two-digit";
import { EASE } from "@sharadox/animation-web-library/ease";
import styles from "../index.module.scss";
import type { NavigationMenuProperties } from "@sharadox/sharadox-web-library/component/navigation/menu/type";

/** The menu's section links, entering one after another. */
const MotionSectionLink = motion.create(SectionLink);

/**
 * The bar's phone menu (below 1320px): the section links entering one after another, the action, and below 720px the
 * style and language switches, fading in and out. The bar loads it only when the menu first opens, so its code and
 * the animation library never weigh on a page's first load.
 *
 * @example
 * <NavigationMenu open links={links} action={action} switches={switches} label="Main" closer={menu.closer} />
 */
export function NavigationMenu({ open, links, action, switches, label, closer }: NavigationMenuProperties) {
  return (
    <AnimatePresence>
      {open && (
        <motion.nav
          id="menu"
          // Smooth scrolling leaves the menu alone, so scrolling it never moves the page behind.
          data-lenis-prevent
          className={styles.menu}
          aria-label={label}
          {...closer}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          {links.map((link, index) => (
            <MotionSectionLink
              key={link.href}
              href={link.href}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.06 + index * 0.05, ease: EASE }}
            >
              <span className="monospace">{twoDigits(index + 1)}</span>
              {link.name}
            </MotionSectionLink>
          ))}
          <motion.div
            className={styles.menuAction}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.06 + links.length * 0.05, ease: EASE }}
          >
            {action}
            {switches}
          </motion.div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
