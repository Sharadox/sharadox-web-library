import { branchAddress } from "@sharadox/metadata-web-library/branch-address";
import type { BranchEnvironment } from "@sharadox/metadata-web-library/branch-address/type";
import { SITE } from "@sharadox/sharadox-web-library/content/site";
import type { ProductAddresses } from "@sharadox/sharadox-web-library/utility/product-address/type";

/** A product's label: lowercase words joined by single hyphens, the first part of its address. */
const PRODUCT = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/**
 * A Sharadox product's address in production, `https://<product>.sharadox.com`.
 *
 * @example
 * productUrl("calendar"); // "https://calendar.sharadox.com"
 */
export function productUrl(product: string): string {
  if (!PRODUCT.test(product)) throw new Error(`not a product label: ${product}`);
  return SITE.url.replace("://", `://${product}.`);
}

/**
 * sharadox.com, the Sharadox Account and the product on this deployment's branch (`development.<site>`,
 * `<feature>.development.<site>`), production's outside Vercel: one sign-in for every sharadox.com site, and a
 * preview never trusts another environment.
 *
 * @example
 * productAddresses("credentials").account; // "https://development.account.sharadox.com" on development's preview
 */
export function productAddresses(product: string, environment: BranchEnvironment = process.env): ProductAddresses {
  return {
    main: branchAddress(SITE.url, environment),
    account: branchAddress(SITE.accountUrl, environment),
    product: branchAddress(productUrl(product), environment),
  };
}

/**
 * Where opening the product leads: signing in on the account site of the same branch, coming back to the product in
 * the same language once signed in (AGENTS.md, "Sign In returns to where it started").
 *
 * @example
 * productSignInAddress("en", "credentials");
 * // "https://account.sharadox.com/en/authentication?return=https%3A%2F%2Fcredentials.sharadox.com%2Fen"
 */
export function productSignInAddress(
  locale: string,
  product: string,
  environment: BranchEnvironment = process.env,
): string {
  const { account, product: home } = productAddresses(product, environment);
  return `${account}/${locale}/authentication?return=${encodeURIComponent(`${home}/${locale}`)}`;
}
