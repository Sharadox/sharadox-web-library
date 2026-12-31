"use client";
import { useState, type CSSProperties } from "react";
import { classNames } from "@sharadox/web-library/class-name";
import { isSoftNavigation } from "@sharadox/web-library/navigation/soft-navigation";
import dynamic from "next/dynamic";
import { Button } from "@sharadox/sharadox-web-library/component/button";
import { Cross } from "@sharadox/sharadox-web-library/component/cross";
import { Eyebrow } from "@sharadox/sharadox-web-library/component/eyebrow";
import { GlobePlaceholder } from "@sharadox/sharadox-web-library/component/globe/placeholder";
import { HeroGuide } from "@sharadox/sharadox-web-library/component/hero/guide";
import { HERO } from "@sharadox/sharadox-web-library/content/hero";
import { translate } from "@sharadox/internationalization-web-library/translate";
import { ACTION } from "@sharadox/sharadox-web-library/content/action";
import { SLOGAN_LINES } from "@sharadox/sharadox-web-library/content/slogan";
import { SECTION } from "@sharadox/sharadox-web-library/content/section";
import styles from "./index.module.scss";
import type { HeroProperties } from "@sharadox/sharadox-web-library/component/hero/type";

const Globe = dynamic(() => import("@sharadox/sharadox-web-library/component/globe"), {
  ssr: false,
  loading: () => <GlobePlaceholder />,
});

/**
 * First screen, inside the grid frame: the slogan rising line by line beside the interactive globe. The entrance is
 * CSS, so the page as sent shows it at once, without waiting for its scripts (the subtitle is the largest text a
 * phone paints first).
 */
export function Hero({ locale }: HeroProperties) {
  // After a language switch the page is rebuilt in place: show it as it was, without replaying the entrance.
  const [settled] = useState(isSoftNavigation);
  const lines = SLOGAN_LINES[locale];
  return (
    <section id={SECTION.home.id} className={styles.hero} data-settled={settled || undefined} data-full-bleed="">
      <HeroGuide />
      <Cross corner="bottom-left" />
      <Cross corner="bottom-right" />
      <div className={styles.copy}>
        <div className={classNames(styles.enter, styles.fade)}>
          <Eyebrow className={styles.eyebrow}>
            <span className={styles.live} aria-hidden /> {translate(HERO.eyebrow, locale)}
          </Eyebrow>
        </div>
        <h1 className={styles.title}>
          {lines.map((line, index) => (
            <span className={styles.line} key={index}>
              <span
                className={classNames(styles.lineInner, styles.enter, index === lines.length - 1 && styles.dim)}
                style={{ "--line": index } as CSSProperties}
              >
                {line}
              </span>
            </span>
          ))}
        </h1>
        <p className={classNames(styles.subtitle, styles.enter)}>{translate(HERO.subtitle, locale)}</p>
        <div className={classNames(styles.actions, styles.enter)}>
          <Button href={`#${SECTION.contact.id}`} arrow>
            {translate(ACTION.startProject, locale)}
          </Button>
          <Button href={`#${SECTION.services.id}`} variant="ghost">
            {translate(HERO.secondary, locale)}
          </Button>
        </div>
      </div>
      <div className={classNames(styles.globe, styles.enter)}>
        <Globe />
        <span className={`${styles.hint} monospace`} aria-hidden>
          {translate(HERO.drag, locale)}
        </span>
      </div>
    </section>
  );
}
