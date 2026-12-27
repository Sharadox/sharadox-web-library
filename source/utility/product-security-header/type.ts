import type { BranchEnvironment } from "@sharadox/metadata-web-library/branch-address/type";

/** What a Sharadox product's Content-Security-Policy is made from. */
export interface ProductContentSecurityPolicyOptions {
  /** This response's nonce (web-library's `createNonce`). */
  nonce: string;
  /** The request's host (`credentials.sharadox.com`, `development.calendar.sharadox.com`): its branch's account site. */
  host: string;
  /** The deployment's variables (`VERCEL_ENV`, `VERCEL_GIT_COMMIT_REF`); `process.env` by default. */
  environment?: BranchEnvironment;
  /** The local development server: evaluating code allowed (React's debugging), and no upgrade to https. */
  development?: boolean;
  /**
   * Other origins the page connects to itself, each an exact `https://host` (web-library checks them), added to
   * `connect-src` only: Sharadox Credentials' leak check adds `https://api.pwnedpasswords.com`. None by default.
   */
  connect?: readonly string[];
}

/** What `productSecurityHeaders` lets the product do. */
export interface ProductSecurityHeaderOptions {
  /** The browser features the product itself may use; `PRODUCT_ALLOWED_FEATURES` by default. */
  allowed?: readonly string[];
}
