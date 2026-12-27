import { expect, test } from "vitest";
import {
  productAddresses,
  productSignInAddress,
  productUrl,
} from "@sharadox/sharadox-web-library/utility/product-address";

const PRODUCTION = { VERCEL_ENV: "production", VERCEL_GIT_COMMIT_REF: "index" };
const DEVELOPMENT = { VERCEL_ENV: "preview", VERCEL_GIT_COMMIT_REF: "development" };
const FEATURE = { VERCEL_ENV: "preview", VERCEL_GIT_COMMIT_REF: "public-shell.development" };

test("a product lives at <product>.sharadox.com in production", () => {
  expect(productUrl("credentials")).toBe("https://credentials.sharadox.com");
  expect(productUrl("calendar")).toBe("https://calendar.sharadox.com");
});

test("refuses a product label that isn't one kebab-case word group", () => {
  for (const label of ["", "Credentials", "a.b", "a/b", "-a", "a--b", "a_b"])
    expect(() => productUrl(label), label).toThrow(/product/);
});

test("in production (and outside Vercel), sharadox.com's sites at their own addresses", () => {
  for (const environment of [PRODUCTION, {}])
    expect(productAddresses("credentials", environment)).toEqual({
      main: "https://sharadox.com",
      account: "https://account.sharadox.com",
      product: "https://credentials.sharadox.com",
    });
});

test("on a preview, every site on the same branch: never another environment's", () => {
  expect(productAddresses("credentials", DEVELOPMENT)).toEqual({
    main: "https://development.sharadox.com",
    account: "https://development.account.sharadox.com",
    product: "https://development.credentials.sharadox.com",
  });
  expect(productAddresses("calendar", FEATURE)).toEqual({
    main: "https://public-shell.development.sharadox.com",
    account: "https://public-shell.development.account.sharadox.com",
    product: "https://public-shell.development.calendar.sharadox.com",
  });
});

test("opening the product signs in on the account site of the same branch, then comes back to the product", () => {
  expect(productSignInAddress("en", "credentials", DEVELOPMENT)).toBe(
    `https://development.account.sharadox.com/en/authentication?return=${encodeURIComponent("https://development.credentials.sharadox.com/en")}`,
  );
  expect(productSignInAddress("pt", "calendar", PRODUCTION)).toBe(
    `https://account.sharadox.com/pt/authentication?return=${encodeURIComponent("https://calendar.sharadox.com/pt")}`,
  );
});

test("reads the deployment's own variables by default", () => {
  expect(productAddresses("credentials")).toEqual(productAddresses("credentials", process.env));
  expect(productSignInAddress("en", "credentials")).toBe(productSignInAddress("en", "credentials", process.env));
});
