import type { InterfaceThemeValues } from "@sharadox/interface-web-library/interface-theme/type";

/**
 * The shared interface pieces (interface-web-library: buttons, cards, fields…) and the account screens dressed as
 * Sharadox: the site's own custom properties (`STYLES`), so they follow every color style the visitor picks, pill
 * buttons as sharadox.com's (filled in the foreground, outlined in its second line), cards and fields on the site's
 * surfaces, and Geist. `ApplicationFrame` puts it around every application screen.
 *
 * @example
 * <AccountTheme theme={INTERFACE_THEME}>{children}</AccountTheme>
 */
export const INTERFACE_THEME: Partial<InterfaceThemeValues> = {
  background: "var(--background)",
  surface: "var(--card)",
  surfaceRaised: "var(--surface)",
  text: "var(--foreground)",
  textSoft: "var(--foreground-2)",
  line: "var(--line-2)",
  accent: "var(--foreground)",
  accentText: "var(--background)",
  danger: "var(--error)",
  dangerText: "var(--background)",
  radius: "16px",
  smallRadius: "10px",
  font: "var(--font-geist-sans), system-ui, sans-serif",
  fontDisplay: "var(--font-geist-sans), system-ui, sans-serif",
  barHeight: "72px",
  fieldBackground: "var(--card)",
  fieldBorder: "var(--line-2)",
  fieldHeight: "46px",
  buttonRadius: "99px",
  buttonHeight: "46px",
  buttonPadding: "0 22px",
  buttonGap: "10px",
  buttonSize: "15px",
  buttonWeight: "500",
  buttonSpacing: "0",
  buttonCase: "none",
  primaryBackground: "var(--foreground)",
  primaryText: "var(--background)",
  secondaryEdge: "var(--line-2)",
  secondaryEdgeHover: "var(--foreground-3)",
  secondaryTextHover: "var(--foreground)",
  cardRadius: "16px",
  cardBackground: "var(--card)",
};
