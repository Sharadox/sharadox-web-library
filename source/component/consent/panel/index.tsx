"use client";
import { useEffect } from "react";
import { ConsentPanel } from "@sharadox/consent-web-library/consent-panel";
import { openConsent } from "@sharadox/consent-web-library/consent";
import { Cross } from "@sharadox/sharadox-web-library/component/cross";
import { CONSENT_CONFIGURATION } from "@sharadox/sharadox-web-library/content/consent";
import type { ConsentPanelLoadedProperties } from "@sharadox/sharadox-web-library/component/consent/panel/type";
import styles from "../index.module.scss";

/**
 * The Sharadox cookie panel itself: the shared consent panel with Sharadox copy, grid marks and a small turning
 * cookie. `Consent` loads it only when it has to show, so its code and the animation library never weigh on a page
 * whose visitor already answered; `reopen` opens it on the selection once it is there (Cookie Preferences was pressed
 * while it loaded).
 *
 * @example
 * <ConsentPanelLoaded copy={consentCopy(CONSENT, "en")} reopen={false} />
 */
export function ConsentPanelLoaded({ copy, reopen }: ConsentPanelLoadedProperties) {
  // The panel's own listener is in place by now (a child's effects run first): ask it again.
  useEffect(() => {
    if (reopen) openConsent();
  }, [reopen]);
  return (
    <ConsentPanel
      configuration={CONSENT_CONFIGURATION}
      copy={copy}
      className={styles.consent}
      icon={
        <span className={styles.cookie} aria-hidden>
          <i />
          <i />
          <i />
        </span>
      }
      decoration={
        <>
          <Cross corner="top-left" />
          <Cross corner="top-right" />
        </>
      }
    />
  );
}
