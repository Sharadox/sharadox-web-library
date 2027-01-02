import type {
  DocumentationKind,
  DocumentationModule,
} from "@sharadox/library-build-web-library/documentation-read/type";
import { translate } from "@sharadox/internationalization-web-library/translate";
import type { Locale, Translated } from "@sharadox/sharadox-web-library/content/locale/type";
import { DESIGN_SOURCE } from "@sharadox/sharadox-web-library/content/design-source";
import {
  DOCUMENTATION_ROOTS,
  type DocumentationRepository,
} from "@sharadox/sharadox-web-library/content/documentation-root";

/**
 * The words of `/documentation`, sharadox.com's one home for the documentation of every public library Sharadox
 * builds with (owner's decision, 2027-01-01): the design system first, then a section per library, each written from
 * its JSDoc, readable by people and, in Markdown, by AI assistants.
 */
export const DOCUMENTATION = {
  path: "/documentation",
  title: { en: "Documentation", pt: "Documentação" },
  description: {
    en: "Every open library Sharadox builds with, from the design system to the icons: guides, live examples and every export's API, for people and AI assistants.",
    pt: "Cada biblioteca aberta com que a Sharadox constrói, do sistema de design aos ícones: guias, exemplos ao vivo e a API de cada exportação, para pessoas e assistentes de IA.",
  },
  overview: { en: "Overview", pt: "Visão Geral" },
  libraries: { en: "Libraries", pt: "Bibliotecas" },
  librariesText: {
    en: "Each library's page: what it is for, how to install it, its guide, and a page for each of its modules.",
    pt: "A página de cada biblioteca: para que serve, como a instalar, o seu guia, e uma página para cada um dos seus módulos.",
  },
  designText: {
    en: "The design system comes first: every piece sharadox.com is built from, live, with its API, and its colors, fonts, icons and brand.",
    pt: "O sistema de design vem primeiro: cada peça de que o sharadox.com é feito, ao vivo, com a sua API, e as suas cores, tipos de letra, ícones e marca.",
  },
  open: { en: "Open", pt: "Abrir" },
  install: { en: "Install", pt: "Instalar" },
  guide: { en: "Guide", pt: "Guia" },
  modules: { en: "Modules", pt: "Módulos" },
  moreModules: { en: "More Modules", pt: "Mais Módulos" },
  markdown: { en: "For AI Assistants", pt: "Para Assistentes de IA" },
  markdownText: {
    en: "This page in Markdown. sharadox.com's llms.txt lists every page of the documentation.",
    pt: "Esta página em Markdown. O llms.txt do sharadox.com lista cada página da documentação.",
  },
  markdownLink: { en: "Markdown", pt: "Markdown" },
  english: {
    en: "The reference is written from the code's own documentation, in English.",
    pt: "A referência é escrita a partir da documentação do próprio código, em inglês.",
  },
  api: { en: "API", pt: "API" },
  moduleDescription: {
    en: "Every export of {module}, from its JSDoc.",
    pt: "Cada exportação de {module}, a partir do seu JSDoc.",
  },
  kind: {
    component: { en: "Component", pt: "Componente" },
    function: { en: "Function", pt: "Função" },
    constant: { en: "Constant", pt: "Constante" },
    type: { en: "Type", pt: "Tipo" },
    interface: { en: "Interface", pt: "Interface" },
    class: { en: "Class", pt: "Classe" },
    enum: { en: "Enumeration", pt: "Enumeração" },
    other: { en: "Export", pt: "Exportação" },
  } satisfies Record<DocumentationKind, Translated>,
  member: {
    name: { en: "Name", pt: "Nome" },
    type: { en: "Type", pt: "Tipo" },
    default: { en: "Default", pt: "Predefinição" },
    description: { en: "Description", pt: "Descrição" },
    optional: { en: "Optional", pt: "Opcional" },
  },
  example: { en: "Example", pt: "Exemplo" },
  deprecated: { en: "Deprecated", pt: "Obsoleto" },
} as const;

/**
 * A library's section of `/documentation`: `design` for the design system, its repository's name for any other.
 *
 * @example
 * documentationSlug("sharadox-design-web-library"); // "design"
 * documentationSlug("icon-web-library"); // "icon-web-library"
 */
export function documentationSlug(repository: DocumentationRepository): string {
  return repository === "sharadox-design-web-library" ? "design" : repository;
}

/**
 * A library's page, after the locale: `/documentation/<section>`.
 *
 * @example
 * documentationLibraryPath("icon-web-library"); // "/documentation/icon-web-library"
 */
export function documentationLibraryPath(repository: DocumentationRepository): string {
  return `${DOCUMENTATION.path}/${documentationSlug(repository)}`;
}

/**
 * A module's page, after the locale: a design system piece sharadox.com shows live is its component page
 * (`/documentation/design/component/<piece>`), any other module `/documentation/<section>/<module>`.
 *
 * @example
 * documentationModulePath("sharadox-design-web-library", "button"); // "/documentation/design/component/button"
 * documentationModulePath("sharadox-web-library", "component/logo"); // "/documentation/sharadox-web-library/component/logo"
 */
export function documentationModulePath(repository: DocumentationRepository, module: string): string {
  if (repository === "sharadox-design-web-library" && module in DESIGN_SOURCE) {
    return `${documentationLibraryPath(repository)}/component/${module}`;
  }
  return `${documentationLibraryPath(repository)}/${module}`;
}

/**
 * The libraries with a section after the design system's, in their order.
 *
 * @example
 * documentationLibraries()[0]; // "icon-web-library"
 */
export function documentationLibraries(): DocumentationRepository[] {
  return DOCUMENTATION_ROOTS.filter((repository) => repository !== "sharadox-design-web-library");
}

/**
 * A module page's description, in a language: the first sentence of its own words, else of its first export's with
 * words, else what it is ("Every export of <module>, from its JSDoc").
 *
 * @example
 * documentationModuleDescription(module, "@sharadox/icon-web-library/icon", "en"); // "A line icon, one em square…"
 */
export function documentationModuleDescription(module: DocumentationModule, specifier: string, locale: Locale): string {
  const words = module.summary || module.exports.find((item) => item.summary)?.summary;
  if (!words) return translate(DOCUMENTATION.moduleDescription, locale).replace("{module}", specifier);
  const line = words.replace(/\s+/g, " ").trim();
  return /^.*?[.!?](?= |$)/.exec(line)?.[0] ?? line;
}
