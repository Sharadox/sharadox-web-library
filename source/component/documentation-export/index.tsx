import { Code } from "@sharadox/sharadox-design-web-library/code";
import { translate } from "@sharadox/internationalization-web-library/translate";
import { DocumentationMarkdown } from "@sharadox/sharadox-web-library/component/documentation-markdown";
import { DESIGN } from "@sharadox/sharadox-web-library/content/design";
import { DOCUMENTATION } from "@sharadox/sharadox-web-library/content/documentation";
import type { DocumentationExportProperties } from "@sharadox/sharadox-web-library/component/documentation-export/type";
import styles from "./index.module.scss";

/** The kinds that are only types, imported with `import type`. */
const TYPE_KINDS = new Set(["type", "interface"]);

/**
 * One export's reference, written from its JSDoc: its name (a heading at `level`, so On This Page lists it) and its
 * kind, how it is imported, its signatures, its deprecation note, its words, its properties as a table (name, type,
 * default, what it is) and its examples, every block of code copyable.
 *
 * @example
 * <DocumentationExport locale="en" item={module.exports[0]} level={2} />
 */
export function DocumentationExport({ locale, item, level }: DocumentationExportProperties) {
  const t = (words: { en: string; pt: string }) => translate(words, locale);
  const Heading = `h${level}` as const;
  const code = (source: string, language: "ts" | "tsx") => (
    <Code
      key={source}
      language={language}
      copyable
      copyLabel={t(DESIGN.piece.copy)}
      copiedLabel={t(DESIGN.piece.copied)}
    >
      {source}
    </Code>
  );
  const type = TYPE_KINDS.has(item.kind) ? "type " : "";
  return (
    <section className={styles.export}>
      <div className={styles.heading}>
        <Heading className={styles.name}>{item.name}</Heading>
        <span className={styles.kind}>{t(DOCUMENTATION.kind[item.kind])}</span>
      </div>
      {code(`import ${type}{ ${item.name} } from "${item.import}";`, "ts")}
      {code(item.signatures.join("\n"), "ts")}
      {item.deprecated !== null && (
        <p className={styles.deprecated}>
          {t(DOCUMENTATION.deprecated)}: <DocumentationMarkdown locale={locale} markdown={item.deprecated} inline />
        </p>
      )}
      {item.summary && <DocumentationMarkdown locale={locale} markdown={item.summary} />}
      {item.members.length > 0 && (
        <div className={styles.table}>
          <table>
            <thead>
              <tr>
                <th scope="col">{t(DOCUMENTATION.member.name)}</th>
                <th scope="col">{t(DOCUMENTATION.member.type)}</th>
                <th scope="col">{t(DOCUMENTATION.member.default)}</th>
                <th scope="col">{t(DOCUMENTATION.member.description)}</th>
              </tr>
            </thead>
            <tbody>
              {item.members.map((member) => (
                <tr key={member.name}>
                  <td>
                    <code>{member.name}</code>
                    {member.optional && ` (${t(DOCUMENTATION.member.optional)})`}
                  </td>
                  <td>
                    <code>{member.type}</code>
                  </td>
                  <td>{member.default && <code>{member.default}</code>}</td>
                  <td>
                    <DocumentationMarkdown locale={locale} markdown={member.summary} inline />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {item.examples.map((example) => code(example, "tsx"))}
    </section>
  );
}
