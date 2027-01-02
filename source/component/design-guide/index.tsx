import { translate } from "@sharadox/internationalization-web-library/translate";
import { DesignPage } from "@sharadox/sharadox-web-library/component/design-page";
import { DocumentationMarkdown } from "@sharadox/sharadox-web-library/component/documentation-markdown";
import { DocumentationMarkdownLink } from "@sharadox/sharadox-web-library/component/documentation-markdown-link";
import { DESIGN } from "@sharadox/sharadox-web-library/content/design";
import { DOCUMENTATION_SOURCE } from "@sharadox/sharadox-web-library/content/documentation-source";
import type { DesignGuideProperties } from "@sharadox/sharadox-web-library/component/design-guide/type";

/**
 * The design system's guide (`/documentation/design/guide`): the library's own guide, what no single piece's
 * reference says (setting it up, its one source of truth, what every piece is for), then its Markdown.
 *
 * @example
 * <DesignGuide locale="en" />
 */
export function DesignGuide({ locale }: DesignGuideProperties) {
  const t = (words: { en: string; pt: string }) => translate(words, locale);
  return (
    <DesignPage title={t(DESIGN.guide.title)} description={t(DESIGN.guide.description)}>
      <DocumentationMarkdown locale={locale} markdown={DOCUMENTATION_SOURCE["sharadox-design-web-library"].guide} />
      <DocumentationMarkdownLink locale={locale} path={DESIGN.guide.path} />
    </DesignPage>
  );
}
