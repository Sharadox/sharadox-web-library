import { Button } from "@sharadox/sharadox-design-web-library/button";
import { translate } from "@sharadox/internationalization-web-library/translate";
import { DesignPage } from "@sharadox/sharadox-web-library/component/design-page";
import { DesignPart } from "@sharadox/sharadox-web-library/component/design-part";
import { DocumentationMarkdownLink } from "@sharadox/sharadox-web-library/component/documentation-markdown-link";
import { DESIGN } from "@sharadox/sharadox-web-library/content/design";
import {
  DOCUMENTATION,
  documentationLibraries,
  documentationLibraryPath,
} from "@sharadox/sharadox-web-library/content/documentation";
import { DOCUMENTATION_INDEX } from "@sharadox/sharadox-web-library/content/documentation-index";
import type { DocumentationOverviewProperties } from "@sharadox/sharadox-web-library/component/documentation-overview/type";
import styles from "./index.module.scss";

/**
 * `/documentation`'s overview, the one home of the documentation of every public library Sharadox builds with (owner's
 * decision, 2027-01-01): the design system first, then every library (its name, what it is, a link to its page),
 * then its Markdown for AI assistants.
 *
 * @example
 * <DocumentationOverview locale="en" />
 */
export function DocumentationOverview({ locale }: DocumentationOverviewProperties) {
  const t = (words: { en: string; pt: string }) => translate(words, locale);
  return (
    <DesignPage title={t(DOCUMENTATION.title)} description={t(DOCUMENTATION.description)}>
      <DesignPart title={t(DESIGN.title)}>
        <p className={styles.text}>{t(DOCUMENTATION.designText)}</p>
        <div className={styles.links}>
          <Button variant="outlined" size={32} href={`/${locale}${DESIGN.path}`}>
            {t(DOCUMENTATION.open)}
          </Button>
        </div>
      </DesignPart>
      <DesignPart title={t(DOCUMENTATION.libraries)}>
        <p className={styles.text}>{t(DOCUMENTATION.librariesText)}</p>
        <ul className={styles.libraries}>
          {documentationLibraries().map((repository) => (
            <li key={repository} className={styles.library}>
              <Button variant="outlined" size={32} href={`/${locale}${documentationLibraryPath(repository)}`}>
                {repository}
              </Button>
              <span className={styles.text}>{DOCUMENTATION_INDEX[repository].description}</span>
            </li>
          ))}
        </ul>
      </DesignPart>
      <DocumentationMarkdownLink locale={locale} path={DOCUMENTATION.path} />
    </DesignPage>
  );
}
