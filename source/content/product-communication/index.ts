import type { IdentifierWords } from "@sharadox/account-web-library/identifier-words/type";
import type { Locale } from "@sharadox/sharadox-web-library/content/locale/type";

/** The products' Communications: the Application declaring each, and its name and description in every language. */
const PRODUCT_COMMUNICATIONS = [
  {
    applicationIdentifier: "sharadox-calendar-web-application",
    identifier: "event-reminder",
    name: { en: "Event Reminder", pt: "Lembrete de Evento" },
    description: {
      en: "Sharadox Calendar tells you when an event of yours is about to start, without saying what it is.",
      pt: "O Sharadox Calendar avisa quando um evento seu está prestes a começar, sem dizer o que é.",
    },
  },
] as const;

/**
 * The names of the products' Communications (`IdentifierWords`), by `<application identifier>.<identifier>` (the bell
 * and the inbox) and by identifier alone (the Communications screen); `accountWords` includes them.
 *
 * @example
 * productCommunicationWords("en")["sharadox-calendar-web-application.event-reminder"]; // "Event Reminder"
 */
export function productCommunicationWords(locale: Locale): IdentifierWords {
  return Object.fromEntries(
    PRODUCT_COMMUNICATIONS.flatMap(({ applicationIdentifier, identifier, name }) => [
      [`${applicationIdentifier}.${identifier}`, name[locale]],
      [identifier, name[locale]],
    ]),
  );
}

/**
 * One line per product Communication saying what it is, for the Communications screen (`CommunicationList`'s
 * `descriptions`).
 *
 * @example
 * <CommunicationList descriptions={productCommunicationDescriptions(locale)} … />
 */
export function productCommunicationDescriptions(locale: Locale): IdentifierWords {
  return Object.fromEntries(
    PRODUCT_COMMUNICATIONS.map(({ identifier, description }) => [identifier, description[locale]]),
  );
}
