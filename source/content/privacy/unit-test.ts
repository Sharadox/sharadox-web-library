import { expect, test } from "vitest";
import { PRIVACY } from "@sharadox/sharadox-web-library/content/privacy";
import { CONSENT, CONSENT_CONFIGURATION } from "@sharadox/sharadox-web-library/content/consent";

test("says Vercel hosts the site and its Accounts, and checks the forms for bots", () => {
  const vercel = PRIVACY.recipients?.find((recipient) => recipient.name === "Vercel");
  expect(vercel?.purpose).toEqual({
    en: "hosts the website and its Accounts, and checks that the forms are sent by a person, not a bot",
    pt: "aloja o website e as suas Contas, e verifica que os formulários são enviados por uma pessoa, e não por um robô",
  });
  expect(PRIVACY.updated).toBe("2026-12-31");
});

test("tells about the Sharadox Accounts: their database, emails, Avatars, backups and how long they are kept", () => {
  expect(PRIVACY.accounts).toEqual({
    cookieDays: 400,
    backupDays: 35,
    inactivityYears: 2,
    inactivityWarningMonths: [6, 3, 1],
    punishments: true,
  });
  expect(PRIVACY.recipients?.map((recipient) => recipient.name)).toEqual([
    "Vercel",
    "Neon",
    "Amazon Web Services",
    "Proton",
  ]);
  expect(PRIVACY.remembered?.[2]?.en).toContain("every Sharadox site at sharadox.com");
});

test("the cookie panel tells about the account's cookie, and asks everyone again", () => {
  expect(CONSENT_CONFIGURATION.version).toBe(2);
  expect(CONSENT.text.en).toContain("once you sign in, your account");
  expect(CONSENT.categories.required.text.pt).toContain("contas");
});

test("the policy tells what the layout remembers in the browser: its choices, the communications and the announcements", () => {
  expect(PRIVACY.remembered?.[3]).toEqual({
    en: "your layout's choices (the side columns' widths and states, and whether the header hides as you scroll), the communications you read or deleted, and the announcements you closed",
    pt: "as escolhas do seu layout (a largura e o estado das colunas laterais, e se o cabeçalho se esconde ao deslizar), as comunicações que leu ou eliminou, e os anúncios que fechou",
  });
});
