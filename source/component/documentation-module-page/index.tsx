import { DesignPage } from "@sharadox/sharadox-web-library/component/design-page";
import { DocumentationExport } from "@sharadox/sharadox-web-library/component/documentation-export";
import { DocumentationMarkdownLink } from "@sharadox/sharadox-web-library/component/documentation-markdown-link";
import { documentationModulePath } from "@sharadox/sharadox-web-library/content/documentation";
import { DOCUMENTATION_SOURCE } from "@sharadox/sharadox-web-library/content/documentation-source";
import { sitePage } from "@sharadox/sharadox-web-library/content/page";
import type { DocumentationModulePageProperties } from "@sharadox/sharadox-web-library/component/documentation-module-page/type";

/**
 * A library module's page on `/documentation` (owner's decision, 2027-01-01: the API reference written from the
 * JSDoc): its import as its title, what it is in a sentence (its page's description), then every export a part of
 * its own (On This Page lists them), then its Markdown for AI assistants.
 *
 * @example
 * <DocumentationModulePage locale="en" repository="icon-web-library" module="icon" />
 */
export function DocumentationModulePage({ locale, repository, module }: DocumentationModulePageProperties) {
  const documentation = DOCUMENTATION_SOURCE[repository];
  const { exports } = documentation.modules.find((candidate) => candidate.name === module)!;
  const path = documentationModulePath(repository, module);
  const page = sitePage(locale, path)!;
  return (
    <DesignPage title={page.title} description={page.description}>
      {exports.map((item) => (
        <DocumentationExport key={`${item.import} ${item.name}`} locale={locale} item={item} level={2} />
      ))}
      <DocumentationMarkdownLink locale={locale} path={path} />
    </DesignPage>
  );
}
