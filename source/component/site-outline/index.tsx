import { PageOutline } from "@sharadox/sharadox-design-web-library/page-outline";
import { translate } from "@sharadox/internationalization-web-library/translate";
import { LAYOUT, LAYOUT_STORAGE_KEY } from "@sharadox/sharadox-web-library/content/layout";
import type { SiteOutlineProperties } from "@sharadox/sharadox-web-library/component/site-outline/type";

/**
 * On This Page on sharadox.com (`PageOutline`), in the page's language: the page's headings (`items`, or read from the
 * page), one width and state for every page, remembered on the device.
 *
 * @example
 * <ApplicationBody end={<SiteOutline locale={locale} />}>…</ApplicationBody>
 */
export function SiteOutline({ locale, items, selector }: SiteOutlineProperties) {
  const t = (words: { en: string; pt: string }) => translate(words, locale);
  return (
    <PageOutline
      label={t(LAYOUT.outline)}
      storageKey={LAYOUT_STORAGE_KEY.outline}
      {...(items && { items })}
      {...(selector && { selector })}
      words={{
        fold: t(LAYOUT.column.fold),
        open: t(LAYOUT.column.open),
        hide: t(LAYOUT.column.hide),
        resize: t(LAYOUT.column.resize),
        close: t(LAYOUT.column.close),
      }}
    />
  );
}
