import { expect, test } from "vitest";
import { z } from "zod";
import { eventReminder } from "@sharadox/sharadox-web-library/content/event-reminder";
import type { CommunicationValueShapes } from "@sharadox/sharadox-web-library/content/event-reminder/type";

// Stand-ins for account-web-library's `/communication-value-shape` (the sites pass the real ones).
const SHAPES: CommunicationValueShapes = {
  utcInstantShape: z.iso.datetime(),
  timeZoneShape: z.string().refine((name) => name.includes("/")),
  communicationAddressShape: (origins) => z.string().refine((text) => origins.includes(URL.parse(text)?.origin ?? "")),
};
const ORIGINS = ["https://calendar.sharadox.com"];
const ADDRESS = "https://calendar.sharadox.com/en/calendar/day";
const TIMED = { startsAt: "2027-07-04T13:00:00Z", timeZone: "Europe/Lisbon", allDay: false, address: ADDRESS };

test("the event reminder: its identifier, and values that say only when, never what", () => {
  const reminder = eventReminder(SHAPES);
  expect(reminder.identifier).toBe("event-reminder");
  const values = reminder.values({ origins: ORIGINS });
  expect(values.safeParse(TIMED)).toEqual({ success: true, data: TIMED });
  expect(values.safeParse({ ...TIMED, title: "Dentist" }).success).toBe(false);
  expect(values.safeParse({ ...TIMED, startsAt: "2027-07-04T14:00:00+01:00" }).success).toBe(false);
  expect(values.safeParse({ ...TIMED, timeZone: "+01:00" }).success).toBe(false);
  expect(values.safeParse({ ...TIMED, allDay: "no" }).success).toBe(false);
  expect(values.safeParse({ ...TIMED, address: "https://example.com/" }).success).toBe(false);
});

test("its words in English and Portuguese, at the event's time in its time zone, or all day", () => {
  const { words } = eventReminder(SHAPES);
  const button = (label: string) => ({ label, address: ADDRESS });
  expect(words.en(TIMED)).toEqual({
    subject: "You Have an Event at 14:00 (Portugal Time)",
    text: "You have an event at 14:00 (Portugal Time)",
    button: button("Open Your Calendar"),
  });
  expect(words.pt(TIMED)).toEqual({
    subject: "Tem um Evento às 14:00 (Hora da Europa Ocidental)",
    text: "Tem um evento às 14:00 (Hora da Europa Ocidental)",
    button: button("Abrir o Seu Calendário"),
  });
  const allDay = { ...TIMED, allDay: true };
  expect(words.en(allDay)).toEqual({
    subject: "You Have an All-Day Event Today",
    text: "You have an all-day event today",
    button: button("Open Your Calendar"),
  });
  expect(words.pt(allDay)).toEqual({
    subject: "Tem um Evento de Dia Inteiro Hoje",
    text: "Tem um evento de dia inteiro hoje",
    button: button("Abrir o Seu Calendário"),
  });
});

test("the time always names the event's time zone, in the language's own words, wherever the reader is", () => {
  const { words } = eventReminder(SHAPES);
  const at = (timeZone: string) => ({ ...TIMED, startsAt: "2027-01-04T14:30:00Z", timeZone });
  expect(words.en(at("America/New_York")).text).toBe("You have an event at 09:30 (Eastern Time)");
  expect(words.pt(at("America/New_York")).text).toBe("Tem um evento às 09:30 (Hora de Nova Iorque)");
  expect(words.en(at("Europe/Lisbon")).subject).toBe("You Have an Event at 14:30 (Portugal Time)");
  expect(words.en(at("UTC")).text).toBe("You have an event at 14:30 (GMT+0)");
  expect(words.pt(at("UTC")).text).toBe("Tem um evento às 14:30 (GMT+0)");
});
