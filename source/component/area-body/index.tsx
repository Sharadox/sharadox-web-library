"use client";
import { usePathname } from "next/navigation";
import { ApplicationBody } from "@sharadox/sharadox-design-web-library/application-body";
import { AreaNavigation } from "@sharadox/sharadox-web-library/component/area-navigation";
import { LOCALES } from "@sharadox/sharadox-web-library/content/locale";
import { siteArea } from "@sharadox/sharadox-web-library/content/site-area";
import type { AreaBodyProperties } from "@sharadox/sharadox-web-library/component/area-body/type";

/**
 * The page beside its area's local navigation (`siteArea`: the Portfolio's, the legal pages'), read from the address,
 * so one layout keeps it while the pages change (route groups would give the pages' share cards hashed addresses);
 * any other page as it is. `SiteLayout` puts it around every page.
 *
 * @example
 * <AreaBody>{children}</AreaBody>
 */
export function AreaBody({ children }: AreaBodyProperties) {
  const { locale, path } = LOCALES.splitPath(usePathname() ?? "/");
  const area = siteArea(path);
  if (!area) return children;
  return (
    <ApplicationBody as="div" start={<AreaNavigation locale={locale} area={area} />}>
      {children}
    </ApplicationBody>
  );
}
