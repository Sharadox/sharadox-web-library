import { z } from "zod";
import { formatTime } from "@sharadox/time-web-library/time-format";
import { nameTimeZone } from "@sharadox/time-web-library/time-zone-name";
import type {
  CommunicationValueShapes,
  EventReminderDeclaration,
} from "@sharadox/sharadox-web-library/content/event-reminder/type";

/**
 * Sharadox Calendar's event reminder (`event-reminder`), as plain data for account-web-library's
 * `declareCommunication`: it says only when, never what (`startsAt` in UTC, the event's `timeZone`, `allDay`, and the
 * calendar's `address`, strictly), in English and Portuguese, the time on a 24-hour clock in the event's time zone, always followed by that zone's name in the language's own
 * words ("14:30 (Portugal Time)", time-web-library's `nameTimeZone`), so a reader elsewhere is never misled.
 * Both the account site (which checks and words it) and Calendar (which sets it up and sends it) declare it from here.
 *
 * @example
 * import * as shapes from "@sharadox/account-web-library/communication-value-shape";
 * export const EVENT_REMINDER = declareCommunication(eventReminder(shapes));
 */
export function eventReminder(shapes: CommunicationValueShapes): EventReminderDeclaration {
  const time = (startsAt: string, timeZone: string, language: string) => {
    const date = new Date(startsAt);
    return `${formatTime(date, timeZone)} (${nameTimeZone(date, timeZone, language)})`;
  };
  return {
    identifier: "event-reminder",
    values: ({ origins }) =>
      z.strictObject({
        startsAt: shapes.utcInstantShape,
        timeZone: shapes.timeZoneShape,
        allDay: z.boolean(),
        address: shapes.communicationAddressShape(origins),
      }),
    words: {
      en: ({ startsAt, timeZone, allDay, address }) => {
        const at = time(startsAt, timeZone, "en");
        return {
          subject: allDay ? "You Have an All-Day Event Today" : `You Have an Event at ${at}`,
          text: allDay ? "You have an all-day event today" : `You have an event at ${at}`,
          button: { label: "Open Your Calendar", address },
        };
      },
      pt: ({ startsAt, timeZone, allDay, address }) => {
        const at = time(startsAt, timeZone, "pt");
        return {
          subject: allDay ? "Tem um Evento de Dia Inteiro Hoje" : `Tem um Evento às ${at}`,
          text: allDay ? "Tem um evento de dia inteiro hoje" : `Tem um evento às ${at}`,
          button: { label: "Abrir o Seu Calendário", address },
        };
      },
    },
  };
}
