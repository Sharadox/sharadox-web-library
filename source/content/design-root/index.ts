/**
 * The design system pieces (`@sharadox/sharadox-design-web-library`) sharadox.com imports itself, in its library and
 * its site: `/documentation/design` shows these and every piece they are built from (`content/design-source`, written by
 * `pnpm design-source:build`). A test keeps the list in step with the code.
 */
export const DESIGN_ROOTS = [
  "announcement-bar",
  "application-body",
  "application-header",
  "application-layout",
  "box",
  "browser-communication",
  "button",
  "code",
  "communication-menu",
  "global-navigation",
  "icon-choice",
  "interface-configuration",
  "interface-style",
  "local-navigation",
  "page-outline",
  "popover",
  "remembered-value",
  "select",
  "skip-link",
  "switch",
] as const;
