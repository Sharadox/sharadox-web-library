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

/** Cookie panel copy: the title, the text and the categories (the buttons' labels are consent-web-library's). */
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
        en: "Your language and the accounts signed in on this browser, for every sharadox.com site (cookies), your style (in your browser's storage), and this answer.",
        pt: "O seu idioma e as contas com sessão iniciada neste browser, para todos os sites sharadox.com (cookies), o seu estilo (no armazenamento do browser), e esta resposta.",
      },
    },
  },
} as const;
