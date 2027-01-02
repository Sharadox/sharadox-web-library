import { Button } from "@sharadox/sharadox-design-web-library/button";
import { translate } from "@sharadox/internationalization-web-library/translate";
import { DesignPart } from "@sharadox/sharadox-web-library/component/design-part";
import { DOCUMENTATION } from "@sharadox/sharadox-web-library/content/documentation";
import type { DocumentationMarkdownLinkProperties } from "@sharadox/sharadox-web-library/component/documentation-markdown-link/type";
import styles from "./index.module.scss";

/**
 * The last part of every documentation page: For AI Assistants, the page in Markdown (`<path>.md`, in English, the
 * language its reference is written in), which sharadox.com's llms.txt lists with every other.
 *
 * @example
 * <DocumentationMarkdownLink locale="en" path="/documentation/icon-web-library" />
 */
export function DocumentationMarkdownLink({ locale, path }: DocumentationMarkdownLinkProperties) {
  const t = (words: { en: string; pt: string }) => translate(words, locale);
  return (
    <DesignPart title={t(DOCUMENTATION.markdown)}>
      <p className={styles.text}>
        {t(DOCUMENTATION.markdownText)} {t(DOCUMENTATION.english)}
      </p>
      <div className={styles.links}>
        <Button variant="outlined" size={32} href={`${path}.md`}>
          {t(DOCUMENTATION.markdownLink)}
        </Button>
      </div>
    </DesignPart>
  );
}
