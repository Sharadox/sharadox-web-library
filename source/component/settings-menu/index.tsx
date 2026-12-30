"use client";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "@sharadox/sharadox-design-web-library/button";
import { Choice } from "@sharadox/sharadox-design-web-library/choice";
import { Popover } from "@sharadox/sharadox-design-web-library/popover";
import { Select } from "@sharadox/sharadox-design-web-library/select";
import { openConsent } from "@sharadox/consent-web-library/consent";
import { rememberLocale } from "@sharadox/internationalization-web-library/locale-preference";
import { switchLocale } from "@sharadox/internationalization-web-library/locale-switch";
import { translate } from "@sharadox/internationalization-web-library/translate";
import { useStyle } from "@sharadox/style-web-library/use-style";
import { CORNER_OPTIONS, SITE_STYLES } from "@sharadox/sharadox-web-library/content/interface";
import { LANGUAGE } from "@sharadox/sharadox-web-library/content/language";
import { LAYOUT } from "@sharadox/sharadox-web-library/content/layout";
import { LOCALES } from "@sharadox/sharadox-web-library/content/locale";
import { CORNER, STYLE } from "@sharadox/sharadox-web-library/content/style";
import type { SettingsMenuProperties } from "@sharadox/sharadox-web-library/component/settings-menu/type";
import styles from "./index.module.scss";

/** The colors in the owner's order (2026-12-30): System (the device's), Black, White. */
const COLORS = ["system", "black", "white"] as const;

/**
 * The header's Settings: an outlined 32 square icon button opening a panel with the color (System, following the
 * device, at first; Black; White), the corners (Circle, Rounded at first, Square), the language (the browser's at
 * first, else English; switching in place and remembered) and Cookie Settings, which opens the cookie panel. Each
 * choice is remembered on the device and applied before the next page's first paint.
 *
 * @example
 * <SettingsMenu locale="en" />
 */
export function SettingsMenu({ locale }: SettingsMenuProperties) {
  const color = useStyle(SITE_STYLES, "color");
  const corner = useStyle(SITE_STYLES, "corner");
  const router = useRouter();
  const path = usePathname();
  const t = (words: { en: string; pt: string }) => translate(words, locale);
  const label = t(LAYOUT.settings.label);
  const changeLanguage = (other: string) => {
    if (other === locale) return;
    rememberLocale(other);
    const href = `/${other}${path.replace(/^\/[^/]+/, "")}`;
    void switchLocale({ href, navigate: (destination) => router.push(destination, { scroll: false }) });
  };
  return (
    <Popover
      aria-label={label}
      horizontal="end"
      className={styles.panel}
      trigger={(attributes) => (
        <Button square variant="outlined" size={32} icon="settings" {...attributes} aria-label={label} />
      )}
    >
      {({ close }) => (
        <>
          <p className={styles.title}>{label}</p>
          <Choice
            label={t(LAYOUT.settings.color)}
            value={color.choice}
            onChange={color.choose}
            options={COLORS.map((name) => ({
              value: name,
              label: name === "system" ? t(STYLE.system) : STYLE.names[name]!,
            }))}
          />
          <Choice
            label={t(LAYOUT.settings.corner)}
            value={corner.choice}
            onChange={corner.choose}
            options={CORNER_OPTIONS.map((name) => ({ value: name, label: t(CORNER.names[name]!) }))}
          />
          <Select
            label={t(LAYOUT.settings.language)}
            value={locale}
            onChange={changeLanguage}
            options={LOCALES.locales.map((other) => ({ value: other, label: LANGUAGE.names[other] }))}
          />
          <Button
            variant="outlined"
            icon="cookie"
            justify="start"
            onClick={() => {
              close();
              openConsent();
            }}
          >
            {t(LAYOUT.settings.cookies)}
          </Button>
        </>
      )}
    </Popover>
  );
}
