import { branchAddress } from "@sharadox/metadata-web-library/branch-address";
import type { BranchEnvironment } from "@sharadox/metadata-web-library/branch-address/type";
import { contentSecurityPolicy } from "@sharadox/web-library/security/content-security-policy";
import { securityHeaders } from "@sharadox/web-library/security/security-header";
import type { SecurityHeader } from "@sharadox/web-library/security/security-header/type";
import { SITE } from "@sharadox/sharadox-web-library/content/site";
import type {
  ProductContentSecurityPolicyOptions,
  ProductSecurityHeaderOptions,
} from "@sharadox/sharadox-web-library/utility/product-security-header/type";

/**
 * A product's own address on any branch: `<product>.sharadox.com`, `development.<product>.sharadox.com` or
 * `<feature>.development.<product>.sharadox.com`; the branch, with its dot, is the first group.
 */
const PRODUCT_HOST =
  /^(?!development\.sharadox\.com$)((?:[a-z0-9]+(?:-[a-z0-9]+)*\.)?development\.)?[a-z0-9]+(?:-[a-z0-9]+)*\.sharadox\.com$/;

/**
 * The browser features every Sharadox product may use itself: passkeys (signing in, opening end-to-end encrypted
 * data) and copying.
 */
export const PRODUCT_ALLOWED_FEATURES = [
  "publickey-credentials-get",
  "publickey-credentials-create",
  "clipboard-write",
] as const;

/**
 * The Sharadox Account's origin on the request's own branch, read from its host, for any product:
 * `credentials.sharadox.com` → `https://account.sharadox.com`, `development.calendar.sharadox.com` →
 * `https://development.account.sharadox.com`, `<feature>.development.<product>.sharadox.com` →
 * `https://<feature>.development.account.sharadox.com`. Production never allows a preview's, whatever the host says;
 * any other host (local, Vercel's own address) takes the deployment's branch (production's outside Vercel).
 *
 * @example
 * productAccountOrigin("development.credentials.sharadox.com"); // "https://development.account.sharadox.com"
 */
export function productAccountOrigin(host: string, environment: BranchEnvironment = process.env): string {
  if (environment.VERCEL_ENV === "production") return SITE.accountUrl;
  const match = PRODUCT_HOST.exec(host.toLowerCase().replace(/:\d+$/, ""));
  if (!match) return branchAddress(SITE.accountUrl, environment);
  return SITE.accountUrl.replace("://", `://${match[1] ?? ""}`);
}

/**
 * A Sharadox product's Content-Security-Policy (web-library's strict `contentSecurityPolicy`): the account site of
 * the request's branch is the one other origin allowed, as the bar reads the session from it (`RemoteAccountButton`),
 * shows its Avatars and signs in there. On a preview deployment (`VERCEL_ENV` "preview") the Vercel Toolbar is allowed
 * too (`vercelToolbar`); production and anywhere outside Vercel stay strict. `connect` adds exact https origins the
 * page itself reaches, to `connect-src` only (each checked by web-library: anything else throws).
 *
 * @example
 * response.headers.set("Content-Security-Policy", productContentSecurityPolicy({ nonce, host: request.nextUrl.hostname }));
 * productContentSecurityPolicy({ nonce, host, connect: ["https://api.pwnedpasswords.com"] });
 */
export function productContentSecurityPolicy({
  nonce,
  host,
  environment = process.env,
  development = false,
  connect = [],
}: ProductContentSecurityPolicyOptions): string {
  const account = productAccountOrigin(host, environment);
  return contentSecurityPolicy({
    nonce,
    connect: [account, ...connect],
    image: [account],
    form: [account],
    development,
    vercelToolbar: environment.VERCEL_ENV === "preview",
  });
}

/**
 * A Sharadox product's headers on every response (web-library's `securityHeaders`): no referrer, no sniffing, never
 * framed, a browsing context of its own, and every powerful browser feature denied but `allowed`
 * (`PRODUCT_ALLOWED_FEATURES` by default). The Content-Security-Policy needs a nonce per page: `productProxy` sets it.
 *
 * @example
 * next: { headers: async () => [{ source: "/:path*", headers: productSecurityHeaders() }] }
 */
export function productSecurityHeaders({
  allowed = PRODUCT_ALLOWED_FEATURES,
}: ProductSecurityHeaderOptions = {}): SecurityHeader[] {
  return securityHeaders({ allowed });
}
