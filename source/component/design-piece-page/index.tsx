import { Box } from "@sharadox/sharadox-design-web-library/box";
import { Button } from "@sharadox/sharadox-design-web-library/button";
import { Code } from "@sharadox/sharadox-design-web-library/code";
import { translate } from "@sharadox/internationalization-web-library/translate";
import { DesignExample } from "@sharadox/sharadox-web-library/component/design-example";
import { DesignPage } from "@sharadox/sharadox-web-library/component/design-page";
import { DesignPart } from "@sharadox/sharadox-web-library/component/design-part";
import { DocumentationExport } from "@sharadox/sharadox-web-library/component/documentation-export";
import { DocumentationMarkdownLink } from "@sharadox/sharadox-web-library/component/documentation-markdown-link";
import { DESIGN, DESIGN_PIECE, designPieceName } from "@sharadox/sharadox-web-library/content/design";
import { DESIGN_SOURCE } from "@sharadox/sharadox-web-library/content/design-source";
import { DOCUMENTATION } from "@sharadox/sharadox-web-library/content/documentation";
import { DOCUMENTATION_SOURCE } from "@sharadox/sharadox-web-library/content/documentation-source";
import type { Locale } from "@sharadox/sharadox-web-library/content/locale/type";
import type { DesignPiecePageProperties } from "@sharadox/sharadox-web-library/component/design-piece-page/type";
import styles from "./index.module.scss";

/** Links to pieces' pages, in a row, or the words saying there are none. */
function PieceLinks({ locale, pieces, none }: { locale: Locale; pieces: readonly string[]; none: string }) {
  if (pieces.length === 0) return <p className={styles.none}>{none}</p>;
  return (
    <div className={styles.links}>
      {pieces.map((piece) => (
        <Button key={piece} variant="outlined" size={32} href={`/${locale}${DESIGN.component.path}/${piece}`}>
          {designPieceName(piece)}
        </Button>
      ))}
    </div>
  );
}

/**
 * A design system piece's page on `/documentation/design` (owner's decision, 2027-01-01): its name and what it is, a live example,
 * its code (the examples its documentation gives, each copyable), its import, the pieces it is built from and the
 * pieces it is used in (alphabetical), each leading to its own page, so a piece's composition can be followed without
 * reading the code, then its API written from its JSDoc (each export a part of its own) and its Markdown.
 *
 * @example
 * <DesignPiecePage locale="en" piece="button" />
 */
export function DesignPiecePage({ locale, piece }: DesignPiecePageProperties) {
  const t = (words: { en: string; pt: string }) => translate(words, locale);
  const { parts, examples } = DESIGN_SOURCE[piece]!;
  const usedIn = Object.keys(DESIGN_SOURCE)
    .filter((other) => DESIGN_SOURCE[other]!.parts.includes(piece))
    .sort();
  const address = `@sharadox/sharadox-design-web-library/${piece}`;
  const api =
    DOCUMENTATION_SOURCE["sharadox-design-web-library"].modules.find((module) => module.name === piece)?.exports ?? [];
  const code = (source: string, language: string) => (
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
  return (
    <DesignPage title={designPieceName(piece)} description={t(DESIGN_PIECE[piece]!.description)}>
      <DesignPart title={t(DESIGN.piece.example)}>
        <Box variant="outlined" padding={16} gap={8} wrap="wrap" className={styles.example}>
          <DesignExample locale={locale} piece={piece} />
        </Box>
      </DesignPart>
      <DesignPart title={t(DESIGN.piece.code)}>
        {examples.map((example) => code(example, example.startsWith("@use") ? "scss" : "tsx"))}
      </DesignPart>
      <DesignPart title={t(DESIGN.piece.import)}>{code(address, "sh")}</DesignPart>
      <DesignPart title={t(DESIGN.piece.parts)}>
        <PieceLinks locale={locale} pieces={parts} none={t(DESIGN.piece.partsNone)} />
      </DesignPart>
      <DesignPart title={t(DESIGN.piece.usedIn)}>
        <PieceLinks locale={locale} pieces={usedIn} none={t(DESIGN.piece.usedInNone)} />
      </DesignPart>
      {api.length > 0 && (
        <DesignPart title={t(DOCUMENTATION.api)}>
          {api.map((item) => (
            <DocumentationExport key={`${item.import} ${item.name}`} locale={locale} item={item} level={3} />
          ))}
        </DesignPart>
      )}
      <DocumentationMarkdownLink locale={locale} path={`${DESIGN.component.path}/${piece}`} />
    </DesignPage>
  );
}
