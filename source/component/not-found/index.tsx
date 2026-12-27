"use client";
import { useState, type CSSProperties } from "react";
import { classNames } from "@sharadox/web-library/class-name";
import { Icon } from "@sharadox/icon-web-library/icon";
import { isSoftNavigation } from "@sharadox/web-library/navigation/soft-navigation";
import dynamic from "next/dynamic";
import { translate } from "@sharadox/internationalization-web-library/translate";
import { Button } from "@sharadox/sharadox-web-library/component/button";
import { Eyebrow } from "@sharadox/sharadox-web-library/component/eyebrow";
import { GlobePlaceholder } from "@sharadox/sharadox-web-library/component/globe/placeholder";
import { Section } from "@sharadox/sharadox-web-library/component/section";
import { NOT_FOUND } from "@sharadox/sharadox-web-library/content/not-found";
import { separated } from "@sharadox/web-library/text/separated";
import { ACTION } from "@sharadox/sharadox-web-library/content/action";
import { SECTION } from "@sharadox/sharadox-web-library/content/section";
import styles from "./index.module.scss";
import type { NotFoundProperties } from "@sharadox/sharadox-web-library/component/not-found/type";

const Globe = dynamic(() => import("@sharadox/sharadox-web-library/component/globe"), {
  ssr: false,
  loading: () => <GlobePlaceholder />,
});

/** When a piece of the entrance (the stylesheet's `rise`) starts, in seconds. */
const rise = (delay: number) => ({ "--delay": `${delay}s` }) as CSSProperties;

/**
 * The 404 page's first screen, in the grid frame: a giant 404 whose zero is the live, draggable globe, the page
 * "off the map", the request that failed, and the way back. Put `ServiceIndex` under it for the five services.
 *
 * @example
 * <NotFound locale="en" path="/en/old-page" />
 */
export function NotFound({ locale, path }: NotFoundProperties) {
  // After a language switch the page is rebuilt in place: show it as it was, without replaying the entrance.
  const [settled] = useState(isSoftNavigation);
  return (
    <Section className={classNames(styles.notFound, settled && styles.settled)} padded={false}>
      <div className={styles.glow} aria-hidden />
      <div className={styles.rise} style={rise(0.05)}>
        <Eyebrow className={styles.eyebrow}>
          <span className={styles.live} aria-hidden /> {separated(translate(NOT_FOUND.error, locale), "404")}
        </Eyebrow>
      </div>
      <div className={styles.code} aria-hidden>
        <span className={classNames(styles.digit, styles.rise)} style={rise(0.15)}>
          4
        </span>
        <span className={styles.world}>
          <Globe />
        </span>
        <span className={classNames(styles.digit, styles.rise)} style={rise(0.35)}>
          4
        </span>
      </div>
      <h1 className={styles.title}>
        <span className={styles.line}>
          <span className={styles.lineInner}>{translate(NOT_FOUND.heading, locale)}</span>
        </span>
      </h1>
      <p className={classNames(styles.text, styles.rise)} style={rise(0.7)}>
        {translate(NOT_FOUND.text, locale)}
      </p>
      <p className={classNames(styles.request, styles.rise, "monospace")} style={rise(0.8)}>
        <span className={styles.method}>GET</span>
        <span className={styles.path}>{path}</span>
        <span className={styles.status}>
          <Icon name="chevron-right" strokeWidth={1.8} /> 404
        </span>
        <span className={styles.caret} aria-hidden />
      </p>
      <div className={classNames(styles.actions, styles.rise)} style={rise(0.9)}>
        <Button href={`/${locale}`} arrow>
          {translate(NOT_FOUND.home, locale)}
        </Button>
        <Button href={`/${locale}#${SECTION.contact.id}`} variant="ghost">
          {translate(ACTION.startProject, locale)}
        </Button>
      </div>
      <p className={classNames(styles.explore, styles.rise, "monospace")} style={rise(1)}>
        {translate(NOT_FOUND.explore, locale)} <Icon name="chevron-down" strokeWidth={1.8} />
      </p>
    </Section>
  );
}
