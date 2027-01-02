/**
 * The public libraries `/documentation` has a section for, in its order: the design system first (its section is
 * `/documentation/design`), then each library at `/documentation/<repository>`. Their documentation is copied from
 * each installed package's `documentation.json` (written from its JSDoc by library-build-web-library's
 * `documentation-generate`) into `content/documentation-source` by `pnpm documentation-source:build`. Private
 * repositories are never listed: their documentation is never published.
 */
export const DOCUMENTATION_ROOTS = [
  "sharadox-design-web-library",
  "icon-web-library",
  "sharadox-brand-web-library",
  "sharadox-web-library",
  "library-build-web-library",
] as const;

/** A library `/documentation` has a section for. */
export type DocumentationRepository = (typeof DOCUMENTATION_ROOTS)[number];
