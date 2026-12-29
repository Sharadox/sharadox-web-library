import type { ConsentConfiguration } from "@sharadox/consent-web-library/consent/type";

/**
 * What the site stores: only what it needs to work, so the panel just tells (one button, and the details). Raise
 * `version` whenever the categories change, so every visitor is told again.
 */
export const CONSENT_CONFIGURATION = {
  storageKey: "consent",
  version: 2,
  categories: [{ key: "required", required: true }],
} as const satisfies ConsentConfiguration;

/**
 * Cookie panel copy: the title, the text and the categories (the buttons' labels are consent-web-library's). Required
 * names the site's domain where it says `{domain}` (`Consent`'s `domain`: sharadox.com, micaelpires.com…).
 */
export const CONSENT = {
  title: { en: "Cookies", pt: "Cookies" },
  text: {
    en: "We keep only what the site needs to work: cookies that remember your language and, once you sign in, your account, and the style you chose, stored in your browser. Nothing tracks you.",
    pt: "Guardamos apenas o que o site precisa para funcionar: cookies que lembram o seu idioma e, depois de entrar, a sua conta, e o estilo que escolheu, guardado no seu browser. Nada o segue.",
  },
  categories: {
    required: {
      title: { en: "Required", pt: "Necessários" },
      text: {
        en: "Your language and the accounts signed in on this browser, for every site at {domain} (cookies), your style (in your browser's storage), and this answer.",
        pt: "O seu idioma e as contas com sessão iniciada neste browser, para todos os sites em {domain} (cookies), o seu estilo (no armazenamento do browser), e esta resposta.",
      },
    },
  },
} as const;

/**
 * How the panel lists a site's own browser storage under Required, after what every Sharadox site keeps: an
 * introduction, then each entry as "<name> (<where>): <what for>".
 */
export const CONSENT_STORAGE = {
  intro: { en: "This site also keeps:", pt: "Este site também guarda:" },
  places: {
    "local-storage": { en: "in your browser's storage", pt: "no armazenamento do browser" },
    "session-storage": {
      en: "in your browser's storage, until you close the tab",
      pt: "no armazenamento do browser, até fechar o separador",
    },
    "indexed-database": { en: "in your browser's database, IndexedDB", pt: "na base de dados do browser, IndexedDB" },
    cookie: { en: "a cookie", pt: "um cookie" },
  },
} as const;
