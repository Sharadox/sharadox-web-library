import { expect, test } from "vitest";
import {
  productCommunicationDescriptions,
  productCommunicationWords,
} from "@sharadox/sharadox-web-library/content/product-communication";
import { accountWords } from "@sharadox/sharadox-web-library/content/account-rule";

test("the products' Communications are named in the bell and on the Communications screen", () => {
  expect(productCommunicationWords("en")).toEqual({
    "sharadox-calendar-web-application.event-reminder": "Event Reminder",
    "event-reminder": "Event Reminder",
  });
  expect(productCommunicationWords("pt")["sharadox-calendar-web-application.event-reminder"]).toBe(
    "Lembrete de Evento",
  );
  expect(productCommunicationWords("pt")["event-reminder"]).toBe("Lembrete de Evento");
  expect(accountWords("pt")["sharadox-calendar-web-application.event-reminder"]).toBe("Lembrete de Evento");
});

test("each says what it is, under its name, in both languages", () => {
  expect(productCommunicationDescriptions("en")["event-reminder"]).toMatch(/^Sharadox Calendar /);
  expect(productCommunicationDescriptions("pt")["event-reminder"]).toMatch(/^O Sharadox Calendar /);
});
