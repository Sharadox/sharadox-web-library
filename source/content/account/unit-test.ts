import { expect, test } from "vitest";
import { ACCOUNT, ACCOUNT_APPLICATION, ACCOUNT_PATH } from "@sharadox/sharadox-web-library/content/account";
import { LOCALES } from "@sharadox/sharadox-web-library/content/locale";
import { SITE } from "@sharadox/sharadox-web-library/content/site";

test("the Sharadox Account lives on its own site, account.sharadox.com, Account Settings at its root", () => {
  expect(SITE.accountUrl).toBe("https://account.sharadox.com");
  expect(ACCOUNT_PATH).toEqual({ home: "", authentication: "/authentication", rules: "/rules" });
});

test("its Application is sharadox.com's, owned by Sharadox, speaking the site's languages", () => {
  expect(ACCOUNT_APPLICATION).toEqual({
    identifier: "sharadox-web-application",
    owner: { name: "Sharadox", identifier: "Sharadox" },
    languages: LOCALES.locales.map((locale) => LOCALES.languageTag(locale)),
  });
  expect(ACCOUNT.name).toEqual({ en: "Sharadox Account", pt: "Conta Sharadox" });
  expect(ACCOUNT.account).toEqual({ en: "Account", pt: "Conta" });
});
