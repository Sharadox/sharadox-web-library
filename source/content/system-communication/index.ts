import type { Communication } from "@sharadox/sharadox-design-web-library/communication-menu/type";
import { translate } from "@sharadox/internationalization-web-library/translate";
import type { Locale } from "@sharadox/sharadox-web-library/content/locale/type";
import { PORTFOLIO } from "@sharadox/sharadox-web-library/content/portfolio";

/**
 * Sharadox's messages to every visitor, newest first: what a visitor signed out sees in Communications (whether each
 * is read or deleted is kept in their browser alone). A new one gets a new `id`, so it shows unread to everyone.
 */
const MESSAGES = [
  {
    id: "new-layout-2026-12-30",
    time: Date.UTC(2026, 11, 30),
    title: { en: "A New Layout", pt: "Um Novo Layout" },
    text: {
      en: "Menus at the side, On This Page, and your own settings for color, corners and language.",
      pt: "Menus ao lado, Nesta Página, e as suas próprias definições de cor, cantos e idioma.",
    },
    path: "",
  },
  {
    id: "portfolio-luis-pires-decor-2026-12-30",
    time: Date.UTC(2026, 11, 30),
    title: { en: "See Our Work, Live", pt: "Veja o Nosso Trabalho, ao Vivo" },
    text: {
      en: "Luis Pires Decor's website, its own components running right here.",
      pt: "O website da Luis Pires Decor, com os seus próprios componentes a funcionar aqui mesmo.",
    },
    path: `${PORTFOLIO.path}/luis-pires-decor-website-and-rebranding`,
  },
] as const;

/**
 * Sharadox's messages to every visitor, in a language, each leading to what it is about.
 *
 * @example
 * systemCommunications("en")[0].title; // "A New Layout"
 */
export function systemCommunications(locale: Locale): Communication[] {
  return MESSAGES.map((message) => ({
    id: message.id,
    time: message.time,
    title: translate(message.title, locale),
    text: translate(message.text, locale),
    href: `/${locale}${message.path}`,
  }));
}
