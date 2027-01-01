"use client";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "@sharadox/sharadox-design-web-library/button";
import { IconChoice } from "@sharadox/sharadox-design-web-library/icon-choice";
import { Popover } from "@sharadox/sharadox-design-web-library/popover";
import { Select } from "@sharadox/sharadox-design-web-library/select";
import { Switch } from "@sharadox/sharadox-design-web-library/switch";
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
import { useHeaderHideSetting } from "@sharadox/sharadox-web-library/utility/header-hide-setting";
import type { SettingsMenuProperties } from "@sharadox/sharadox-web-library/component/settings-menu/type";
import styles from "./index.module.scss";

/** The colors in the owner's order (2027-01-01), each with its icon: White (the sun), Black (the moon), System (the device's, a screen). */
const COLORS = [
  { name: "white", icon: "sun" },
  { name: "black", icon: "moon" },
  { name: "system", icon: "monitor" },
] as const;

/**
 * The header's Settings: an outlined 32 square icon button opening a panel with the color (White; Black at first;
 * System, following the device) and the corners (Square, Rounded at first, Circle), each a 32 framed group of icon
 * buttons named in the browser's tip, the language (the browser's at first, else English; switching in place and
 * remembered), Hide Header on Scroll (off at first) and Cookie Settings, which opens the cookie panel. Each choice is
 * remembered on the device and applied at once (the styles before the next page's first paint).
 *
 * @example
 * <SettingsMenu locale="en" />
 */
export function SettingsMenu({ locale }: SettingsMenuProperties) {
  const color = useStyle(SITE_STYLES, "color");
  const corner = useStyle(SITE_STYLES, "corner");
  const headerHide = useHeaderHideSetting();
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
      className={styles.panel}
      trigger={(attributes) => (
        <Button square variant="outlined" size={32} icon="settings" {...attributes} aria-label={label} />
      )}
    >
      {({ close }) => (
        <>
          <p className={styles.title}>{label}</p>
          <div className={styles.field}>
            {/* Its name shows above it, like the language's; the group is named by it already. */}
            <span className={styles.label} aria-hidden="true">
              {t(LAYOUT.settings.color)}
            </span>
            <IconChoice
              label={t(LAYOUT.settings.color)}
              value={color.choice}
              onChange={color.choose}
              options={COLORS.map(({ name, icon }) => ({
                value: name,
                label: name === "system" ? t(STYLE.system) : STYLE.names[name]!,
                icon,
              }))}
            />
          </div>
          <div className={styles.field}>
            <span className={styles.label} aria-hidden="true">
              {t(LAYOUT.settings.corner)}
            </span>
            <IconChoice
              label={t(LAYOUT.settings.corner)}
              value={corner.choice}
              onChange={corner.choose}
              options={CORNER_OPTIONS.map((name) => ({
                value: name,
                label: t(CORNER.names[name]!),
                icon: `corner-${name}` as const,
              }))}
            />
          </div>
          <Select
            label={t(LAYOUT.settings.language)}
            value={locale}
            onChange={changeLanguage}
            options={LOCALES.locales.map((other) => ({ value: other, label: LANGUAGE.names[other] }))}
          />
          <Switch
            label={t(LAYOUT.settings.headerHide)}
            checked={headerHide.value}
            onChange={headerHide.set}
            container={{ className: styles.switch }}
          />
          <Button
            variant="outlined"
            icon="cookie"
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
