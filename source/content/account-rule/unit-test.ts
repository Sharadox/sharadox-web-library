import { expect, test } from "vitest";
import { BAN_PUNISHMENT } from "@sharadox/account-web-library/account-application";
import { ACCOUNT_APPLICATION } from "@sharadox/sharadox-web-library/content/account";
import {
  ACCOUNT_RULE_PAGE,
  ACCOUNT_RULES,
  accountWords,
  preparedRules,
} from "@sharadox/sharadox-web-library/content/account-rule";

test("every Rule has a unique kebab-case identifier and its words in both languages", () => {
  const identifiers = ACCOUNT_RULES.map((rule) => rule.identifier);
  expect(new Set(identifiers).size).toBe(identifiers.length);
  for (const rule of ACCOUNT_RULES) {
    expect(rule.identifier).toMatch(/^[a-z]+(-[a-z]+)*$/);
    expect(rule.title.en && rule.title.pt && rule.description.en && rule.description.pt).toBeTruthy();
  }
  expect(ACCOUNT_RULE_PAGE.title).toEqual({ en: "The Rules", pt: "As Regras" });
});

test("the Rules are stored as identifiers, each with its Ban (null: permanent)", () => {
  const rules = preparedRules();
  expect(rules).toHaveLength(ACCOUNT_RULES.length);
  expect(rules[0]).toEqual({ identifier: "spam", punishments: [{ identifier: BAN_PUNISHMENT, seconds: 7 * 86_400 }] });
  expect(rules.find((rule) => rule.identifier === "service-attack")!.punishments[0]!.seconds).toBeNull();
});

test("the screens' words name the account system's identifiers and the Rules under the site's Application", () => {
  const words = accountWords("pt");
  expect(words[`${ACCOUNT_APPLICATION.identifier}.spam`]).toBe("Spam e Atividade Falsa");
  expect(Object.keys(words).length).toBeGreaterThan(ACCOUNT_RULES.length);
  expect(accountWords("en")[`${ACCOUNT_APPLICATION.identifier}.impersonation`]).toBe("Pretending to Be Someone Else");
});
