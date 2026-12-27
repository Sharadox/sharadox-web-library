import type { z } from "zod";

/**
 * The value shapes the account system checks a Communication's values with: account-web-library's
 * `/communication-value-shape` exports, passed in by the site (`import * as shapes from …`), so this library needs no
 * new account-web-library version.
 */
export interface CommunicationValueShapes {
  /** An instant in ISO 8601, in UTC (ending in `Z`). */
  utcInstantShape: z.ZodType<string>;
  /** An IANA time zone the platform knows. */
  timeZoneShape: z.ZodType<string>;
  /** An `https` address on one of the sending Application's same-branch origins, at most 2,048 characters. */
  communicationAddressShape: (origins: readonly string[]) => z.ZodType<string>;
}

/** An event reminder's values: when the event starts (UTC), its time zone, whether it lasts all day, and the link. */
export interface EventReminderValues {
  startsAt: string;
  timeZone: string;
  allDay: boolean;
  address: string;
}

/** An event reminder in one language: its subject (Title Case), its sentence, and its button. */
export interface EventReminderMessage {
  subject: string;
  text: string;
  button: { label: string; address: string };
}

/**
 * The event reminder's declaration, shaped as account-web-library's `DeclaredCommunication<EventReminderValues>`
 * (structurally, so `declareCommunication` takes it as it is).
 */
export type EventReminderDeclaration = {
  identifier: "event-reminder";
  values: (context: { origins: readonly string[] }) => z.ZodType<EventReminderValues>;
  words: {
    readonly en: (values: EventReminderValues) => EventReminderMessage;
    readonly pt: (values: EventReminderValues) => EventReminderMessage;
  };
};
