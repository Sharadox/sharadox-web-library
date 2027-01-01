import { LAYOUT } from "@sharadox/sharadox-web-library/content/layout";

/**
 * The Account page, where the header's Account button leads (its address after the locale), and its words while
 * sharadox.com has no account yet.
 */
export const ACCOUNT_PAGE = {
  path: "/account",
  title: LAYOUT.account,
  description: {
    en: "The Sharadox Account is coming: one sign-in for everything Sharadox makes.",
    pt: "A Conta Sharadox está a chegar: uma só sessão para tudo o que a Sharadox faz.",
  },
  text: {
    en: "Signing in isn't open yet. Until then, everything on sharadox.com works without an account: your settings and communications stay in this browser.",
    pt: "Ainda não é possível iniciar sessão. Até lá, tudo no sharadox.com funciona sem conta: as suas definições e comunicações ficam neste browser.",
  },
  home: { en: "Back to Home", pt: "Voltar ao Início" },
} as const;
