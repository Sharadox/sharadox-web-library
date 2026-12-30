"use client";
import { Button } from "@sharadox/sharadox-design-web-library/button";
import { openConsent } from "@sharadox/consent-web-library/consent";
import type { CookieSettingsButtonProperties } from "@sharadox/sharadox-web-library/component/cookie-settings-button/type";

/**
 * A transparent 32 button that opens the cookie panel, so the visitor can change their answer (the footer's).
 *
 * @example
 * <CookieSettingsButton label="Cookie Settings" />
 */
export function CookieSettingsButton({ label }: CookieSettingsButtonProperties) {
  return (
    <Button variant="transparent" size={32} onClick={openConsent} data-preferences-link="">
      {label}
    </Button>
  );
}
