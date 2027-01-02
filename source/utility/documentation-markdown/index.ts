import { documentationExportText } from "@sharadox/library-build-web-library/documentation-text";
import { DESIGN, DESIGN_PIECE, designPieceName, type DesignGroup } from "@sharadox/sharadox-web-library/content/design";
import { DESIGN_SOURCE } from "@sharadox/sharadox-web-library/content/design-source";
import {
  DOCUMENTATION,
  documentationLibraries,
  documentationLibraryPath,
  documentationModulePath,
} from "@sharadox/sharadox-web-library/content/documentation";
import {
  DOCUMENTATION_ROOTS,
  type DocumentationRepository,
} from "@sharadox/sharadox-web-library/content/documentation-root";
import { DOCUMENTATION_SOURCE } from "@sharadox/sharadox-web-library/content/documentation-source";
import { sitePage, sitePages } from "@sharadox/sharadox-web-library/content/page";
import { SITE } from "@sharadox/sharadox-web-library/content/site";

const DESIGN_REPOSITORY = "sharadox-design-web-library";

/** A documentation page's Markdown address: `https://sharadox.com<path>.md`. */
const markdownUrl = (path: string) => `${SITE.url}${path}.md`;
/** A link to a page's Markdown, as a list item, with what it is. */
const item = (label: string, path: string, words = "") => `- [${label}](${markdownUrl(path)})${words && `: ${words}`}`;
/** A fenced code block. */
const fence = (language: string, code: string) => `\`\`\`${language}\n${code}\n\`\`\``;
/** The page's title and description, in English. */
const heading = (path: string) => {
  const page = sitePage("en", path)!;
  return `# ${page.title}\n\n> ${page.description}`;
};
/** The parts of a page, each only when it has words, one blank line apart, ending the file with a newline. */
const join = (...parts: string[]) => `${parts.filter(Boolean).join("\n\n")}\n`;

function overviewText(): string {
  return join(
    heading(DOCUMENTATION.path),
    `## ${DESIGN.title.en}\n\n${item(DESIGN.title.en, DESIGN.path, DOCUMENTATION.designText.en)}`,
    `## ${DOCUMENTATION.libraries.en}\n\n${documentationLibraries()
      .map((repository) =>
        item(repository, documentationLibraryPath(repository), DOCUMENTATION_SOURCE[repository].description),
      )
      .join("\n")}`,
  );
}

function designText(): string {
  const pieces = Object.keys(DESIGN_SOURCE).sort();
  return join(
    heading(DESIGN.path),
    DESIGN.intro.en,
    `## ${DESIGN.foundations.en}\n\n${[DESIGN.guide, ...Object.values(DESIGN.foundation)]
      .map((page) => item(page.title.en, page.path, page.description.en))
      .join("\n")}`,
    ...(Object.keys(DESIGN.group) as DesignGroup[]).map(
      (group) =>
        `## ${DESIGN.group[group].en}\n\n${pieces
          .filter((piece) => DESIGN_PIECE[piece]!.group === group)
          .map((piece) =>
            item(designPieceName(piece), `${DESIGN.component.path}/${piece}`, DESIGN_PIECE[piece]!.description.en),
          )
          .join("\n")}`,
    ),
    `## ${DOCUMENTATION.moreModules.en}\n\n${DOCUMENTATION_SOURCE[DESIGN_REPOSITORY].modules
      .filter((module) => !(module.name in DESIGN_SOURCE))
      .map((module) => item(module.name, documentationModulePath(DESIGN_REPOSITORY, module.name)))
      .join("\n")}`,
  );
}

function pieceText(piece: string): string {
  const { parts, examples } = DESIGN_SOURCE[piece]!;
  const links = (names: readonly string[]) =>
    names.map((name) => item(designPieceName(name), `${DESIGN.component.path}/${name}`)).join("\n") || "None.";
  const usedIn = Object.keys(DESIGN_SOURCE)
    .filter((other) => DESIGN_SOURCE[other]!.parts.includes(piece))
    .sort();
  const api = DOCUMENTATION_SOURCE[DESIGN_REPOSITORY].modules.find((module) => module.name === piece)?.exports ?? [];
  return join(
    heading(`${DESIGN.component.path}/${piece}`),
    `Shown live at ${SITE.url}/en${DESIGN.component.path}/${piece}.`,
    `## ${DESIGN.piece.import.en}\n\n${fence("ts", `@sharadox/sharadox-design-web-library/${piece}`)}`,
    `## ${DESIGN.piece.code.en}\n\n${examples.map((example) => fence("tsx", example)).join("\n\n")}`,
    `## ${DESIGN.piece.parts.en}\n\n${links(parts)}`,
    `## ${DESIGN.piece.usedIn.en}\n\n${links(usedIn)}`,
    api.length > 0
      ? `## ${DOCUMENTATION.api.en}\n\n${api.map((entry) => documentationExportText(entry, 3)).join("\n\n")}`
      : "",
  );
}

function libraryText(repository: DocumentationRepository): string {
  const { install, guide, modules } = DOCUMENTATION_SOURCE[repository];
  return join(
    heading(documentationLibraryPath(repository)),
    `## ${DOCUMENTATION.install.en}\n\n${fence("sh", install)}`,
    guide && `## ${DOCUMENTATION.guide.en}\n\n${guide}`,
    `## ${DOCUMENTATION.modules.en}\n\n${modules
      .map((module) =>
        item(
          module.name,
          documentationModulePath(repository, module.name),
          sitePage("en", documentationModulePath(repository, module.name))?.description,
        ),
      )
      .join("\n")}`,
  );
}

function moduleText(repository: DocumentationRepository, name: string): string {
  const module = DOCUMENTATION_SOURCE[repository].modules.find((candidate) => candidate.name === name)!;
  return join(
    heading(documentationModulePath(repository, name)),
    ...module.exports.map((entry) => documentationExportText(entry, 2)),
  );
}

/** Every documentation page's Markdown, by its address after the locale. */
function markdownPages(): Map<string, () => string> {
  const pages = new Map<string, () => string>([
    [DOCUMENTATION.path, overviewText],
    [DESIGN.path, designText],
    [DESIGN.guide.path, () => join(heading(DESIGN.guide.path), DOCUMENTATION_SOURCE[DESIGN_REPOSITORY].guide)],
  ]);
  for (const page of Object.values(DESIGN.foundation)) {
    pages.set(page.path, () => join(heading(page.path), `Shown live at ${SITE.url}/en${page.path}.`));
  }
  for (const piece of Object.keys(DESIGN_SOURCE))
    pages.set(`${DESIGN.component.path}/${piece}`, () => pieceText(piece));
  for (const repository of DOCUMENTATION_ROOTS) {
    if (repository !== DESIGN_REPOSITORY)
      pages.set(documentationLibraryPath(repository), () => libraryText(repository));
    for (const module of DOCUMENTATION_SOURCE[repository].modules) {
      const path = documentationModulePath(repository, module.name);
      if (!pages.has(path)) pages.set(path, () => moduleText(repository, module.name));
    }
  }
  return pages;
}

/**
 * A documentation page in Markdown, for AI assistants, in English (the language its reference is written in), by its
 * address after the locale (`/documentation/icon-web-library/icon`), served at `<address>.md`: its title and
 * description, then its parts, each linking to the other pages' Markdown. Undefined for any other address.
 *
 * @example
 * documentationMarkdown("/documentation/icon-web-library"); // "# @sharadox/icon-web-library\n\n> Line icons…"
 */
export function documentationMarkdown(path: string): string | undefined {
  return markdownPages().get(path)?.();
}

/**
 * The address (after the locale) of every documentation page with its Markdown, in the order of sharadox.com's pages.
 *
 * @example
 * documentationMarkdownPaths()[0]; // "/documentation"
 */
export function documentationMarkdownPaths(): string[] {
  const pages = markdownPages();
  return sitePages("en")
    .map((page) => page.path)
    .filter((path) => pages.has(path));
}
