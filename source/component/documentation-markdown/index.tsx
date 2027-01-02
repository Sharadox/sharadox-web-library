import { Code } from "@sharadox/sharadox-design-web-library/code";
import { translate } from "@sharadox/internationalization-web-library/translate";
import { marked } from "marked";
import { DESIGN } from "@sharadox/sharadox-web-library/content/design";
import type { DocumentationMarkdownProperties } from "@sharadox/sharadox-web-library/component/documentation-markdown/type";
import styles from "./index.module.scss";

/**
 * A library's own Markdown (its guide, the words of its JSDoc) as the page's words: every code block the design
 * system's `Code` (highlighted in its language, copyable), everything else (paragraphs, lists, tables, inline code)
 * drawn from the Markdown. The text is the libraries' own, written from their code, never a visitor's. Headings keep
 * their level: a guide's `##` sits under the page's title, listed in On This Page.
 *
 * @example
 * <DocumentationMarkdown locale="en" markdown={documentation.guide} />
 */
export function DocumentationMarkdown({ locale, markdown, inline = false }: DocumentationMarkdownProperties) {
  if (inline) {
    return (
      <span
        className={styles.markdown}
        dangerouslySetInnerHTML={{ __html: marked.parseInline(markdown, { async: false }) }}
      />
    );
  }
  const t = (words: { en: string; pt: string }) => translate(words, locale);
  return (
    <div className={styles.markdown}>
      {marked.lexer(markdown).map((token, index) =>
        token.type === "code" ? (
          <Code
            key={index}
            {...(token.lang ? { language: token.lang as string } : {})}
            copyable
            copyLabel={t(DESIGN.piece.copy)}
            copiedLabel={t(DESIGN.piece.copied)}
          >
            {token.text as string}
          </Code>
        ) : (
          <div key={index} className={styles.block} dangerouslySetInnerHTML={{ __html: marked.parser([token]) }} />
        ),
      )}
    </div>
  );
}
