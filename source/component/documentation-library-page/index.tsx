import { Button } from "@sharadox/sharadox-design-web-library/button";
import { Code } from "@sharadox/sharadox-design-web-library/code";
import { translate } from "@sharadox/internationalization-web-library/translate";
import { DesignPage } from "@sharadox/sharadox-web-library/component/design-page";
import { DesignPart } from "@sharadox/sharadox-web-library/component/design-part";
import { DocumentationMarkdown } from "@sharadox/sharadox-web-library/component/documentation-markdown";
import { DocumentationMarkdownLink } from "@sharadox/sharadox-web-library/component/documentation-markdown-link";
import { DESIGN } from "@sharadox/sharadox-web-library/content/design";
import {
  DOCUMENTATION,
  documentationLibraryPath,
  documentationModulePath,
} from "@sharadox/sharadox-web-library/content/documentation";
import { DOCUMENTATION_SOURCE } from "@sharadox/sharadox-web-library/content/documentation-source";
import type { DocumentationLibraryPageProperties } from "@sharadox/sharadox-web-library/component/documentation-library-page/type";
import styles from "./index.module.scss";

/**
 * A library's page on `/documentation`, written from its `documentation.json`: its name and what it is, how to
 * install it (copyable), its guide (what no single export says), a link to each of its modules' pages, and its
 * Markdown for AI assistants.
 *
 * @example
 * <DocumentationLibraryPage locale="en" repository="icon-web-library" />
 */
export function DocumentationLibraryPage({ locale, repository }: DocumentationLibraryPageProperties) {
  const t = (words: { en: string; pt: string }) => translate(words, locale);
  const { name, description, install, guide, modules } = DOCUMENTATION_SOURCE[repository];
  return (
    <DesignPage title={name} description={description}>
      <DesignPart title={t(DOCUMENTATION.install)}>
        <Code language="sh" copyable copyLabel={t(DESIGN.piece.copy)} copiedLabel={t(DESIGN.piece.copied)}>
          {install}
        </Code>
      </DesignPart>
      {guide && (
        <DesignPart title={t(DOCUMENTATION.guide)}>
          <DocumentationMarkdown locale={locale} markdown={guide} />
        </DesignPart>
      )}
      <DesignPart title={t(DOCUMENTATION.modules)}>
        <div className={styles.links}>
          {modules.map((module) => (
            <Button
              key={module.name}
              variant="outlined"
              size={32}
              href={`/${locale}${documentationModulePath(repository, module.name)}`}
            >
              {module.name}
            </Button>
          ))}
        </div>
      </DesignPart>
      <DocumentationMarkdownLink locale={locale} path={documentationLibraryPath(repository)} />
    </DesignPage>
  );
}
