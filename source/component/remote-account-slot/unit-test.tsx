import { isValidElement } from "react";
import { expect, test } from "vitest";
import { remoteAccount } from "@sharadox/sharadox-web-library/component/remote-account-slot";

test("reads the account in the browser from the account site on the same branch, and leads to Account Settings", () => {
  const account = remoteAccount("pt", "https://development.account.sharadox.com");
  expect(account.href).toBe("https://development.account.sharadox.com/pt");
  expect(isValidElement(account.signedOut)).toBe(true);
  expect(isValidElement(account.signedIn)).toBe(true);
  const signedOut = account.signedOut as { props: { locale: string; address: string } };
  expect(signedOut.props).toMatchObject({ locale: "pt", address: "https://development.account.sharadox.com" });
  const signedIn = account.signedIn as { props: { words: Record<string, string> } };
  expect(Object.keys(signedIn.props.words).length).toBeGreaterThan(0);
});
