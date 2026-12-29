"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { CONSENT_OPEN_EVENT } from "@sharadox/consent-web-library/consent";
import { consentCopy } from "@sharadox/consent-web-library/consent-copy";
import { useConsent } from "@sharadox/consent-web-library/use-consent";
import { CONSENT, CONSENT_CONFIGURATION, CONSENT_STORAGE } from "@sharadox/sharadox-web-library/content/consent";
import { LOCALES } from "@sharadox/sharadox-web-library/content/locale";
import { SITE } from "@sharadox/sharadox-web-library/content/site";
import type { Translated } from "@sharadox/sharadox-web-library/content/locale/type";
import type { ConsentProperties } from "@sharadox/sharadox-web-library/component/consent/type";

/** The panel, with the animation library: loaded only when it has to show. */
const ConsentPanelLoaded = dynamic(
  () => import("@sharadox/sharadox-web-library/component/consent/panel").then((module) => module.ConsentPanelLoaded),
  { ssr: false },
);

/**
 * The Sharadox cookie panel: the shared consent panel with Sharadox copy, grid marks and a small turning cookie. It
 * tells what every Sharadox site keeps under Required, naming the site's `domain` (sharadox.com by default), then the
 * site's own browser storage (`storage`: its name, where it is kept and what for). Its code loads only when it has to show: on a visit without an answer, or when
 * Cookie Preferences reopens it.
 *
 * @example
 * <Consent locale="en" domain="micaelpires.com" storage={[{ name: "credentials-lock-setting", place: "local-storage", text }]} />
 */
export function Consent({ locale, domain = new URL(SITE.url).hostname, storage = [] }: ConsentProperties) {
  const { status } = useConsent(CONSENT_CONFIGURATION);
  const [reopen, setReopen] = useState(false);
  useEffect(() => {
    const open = () => setReopen(true);
    addEventListener(CONSENT_OPEN_EVENT, open);
    return () => removeEventListener(CONSENT_OPEN_EVENT, open);
  }, []);
  const content = {
    ...CONSENT,
    categories: {
      required: {
        ...CONSENT.categories.required,
        text: Object.fromEntries(
          LOCALES.locales.map((language) => [
            language,
            [
              CONSENT.categories.required.text[language].replace("{domain}", domain),
              ...(storage.length === 0
                ? []
                : [
                    CONSENT_STORAGE.intro[language],
                    ...storage.map(
                      (entry) =>
                        `${entry.name} (${CONSENT_STORAGE.places[entry.place][language]}): ${entry.text[language]}`,
                    ),
                  ]),
            ].join(" "),
          ]),
        ) as Translated,
      },
    },
  };
  if (!reopen && status?.kind !== "unknown") return null;
  return <ConsentPanelLoaded copy={consentCopy(content, locale)} reopen={reopen} />;
}
