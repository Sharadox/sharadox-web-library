import { expect, test } from "vitest";
import { PRIVACY } from "@sharadox/sharadox-web-library/content/privacy";

test("says Vercel checks the form's submissions for bots, as well as hosting the site", () => {
  const vercel = PRIVACY.recipients?.find((recipient) => recipient.name === "Vercel");
  expect(vercel?.purpose).toEqual({
    en: "hosts the website, and checks that the form is sent by a person, not a bot",
    pt: "aloja o website, e verifica que o formulário é enviado por uma pessoa, e não por um robô",
  });
  expect(PRIVACY.updated).toBe("2026-12-06");
});
