import { LOCALES } from "@sharadox/sharadox-web-library/content/locale";

/**
 * Where the account's pages are on the account site (`account.sharadox.com`, `SITE.accountUrl`), after the locale:
 * Account Settings at its root, the Authentication page, and the Rules.
 */
export const ACCOUNT_PATH = { home: "", authentication: "/authentication", rules: "/rules" } as const;

/**
 * The account system's Application on sharadox.com: the site itself, owned by the account that manages every Sharadox
 * Application (and, later, every product signing in with a Sharadox account) and handles Punishment Reviews, speaking
 * the site's languages (BCP 47, English first: the ones an account may choose for its Emails). Its Email is
 * configuration (it differs between development and production), so it isn't here.
 */
export const ACCOUNT_APPLICATION = {
  identifier: "sharadox-web-application",
  owner: { name: "Sharadox", identifier: "Sharadox" },
  languages: LOCALES.locales.map((locale) => LOCALES.languageTag(locale)),
} as const;

/** Sharadox's words around the account; the account screens' own come from the account library. */
export const ACCOUNT = {
  name: { en: "Sharadox Account", pt: "Conta Sharadox" },
  description: {
    en: "One Sharadox account for every Sharadox site and product. Sign in with a code sent to your email: no password to remember.",
    pt: "Uma conta Sharadox para todos os sites e produtos Sharadox. Entre com um código enviado para o seu email: sem palavra-passe para lembrar.",
  },
  /** The bar's button, signed out, and the footer's link. */
  account: { en: "Account", pt: "Conta" },
} as const;
