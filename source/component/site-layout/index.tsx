import { OffscreenLoops } from "@sharadox/animation-web-library/offscreen-loops";
import { ApplicationLayout } from "@sharadox/sharadox-design-web-library/application-layout";
import { SkipLink } from "@sharadox/sharadox-design-web-library/skip-link";
import { translate } from "@sharadox/internationalization-web-library/translate";
import { AreaBody } from "@sharadox/sharadox-web-library/component/area-body";
import { Consent } from "@sharadox/sharadox-web-library/component/consent";
import { SiteFooter } from "@sharadox/sharadox-web-library/component/site-footer";
import { SiteHeader } from "@sharadox/sharadox-web-library/component/site-header";
import { LAYOUT, LAYOUT_STORAGE } from "@sharadox/sharadox-web-library/content/layout";
import type { SiteLayoutProperties } from "@sharadox/sharadox-web-library/component/site-layout/type";

/**
 * sharadox.com's one layout (owner's design, 2026-12-30), the same on every page and kept while pages change (put it
 * in the `[locale]` layout): a skip link to the content, the header (`SiteHeader`), the page (beside its area's local
 * navigation, `AreaBody`), and the footer
 * (`SiteFooter`) at the end; endless animations rest while off screen, and the cookie panel lists what the layout
 * keeps in the browser (`LAYOUT_STORAGE`).
 *
 * @example
 * <SiteLayout locale={locale}>{children}</SiteLayout>
 */
export function SiteLayout({ locale, children }: SiteLayoutProperties) {
  return (
    <ApplicationLayout
      before={<SkipLink label={translate(LAYOUT.skip, locale)} href="#content" />}
      header={<SiteHeader locale={locale} />}
      footer={<SiteFooter locale={locale} />}
      after={
        <>
          <OffscreenLoops />
          <Consent locale={locale} storage={LAYOUT_STORAGE} />
        </>
      }
    >
      <AreaBody>{children}</AreaBody>
    </ApplicationLayout>
  );
}
