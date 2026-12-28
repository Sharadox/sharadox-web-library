import type { NextRequest } from "next/server";
import { answerApplicationGate, isApplicationPublicPath } from "@sharadox/account-web-library/application-gate";
import { accessCookieNames } from "@sharadox/account-web-library/access-cookie";
import { deploymentEnvironment } from "@sharadox/account-web-library/deployment-environment";
import { readCallerAccess } from "@sharadox/account-web-library/access-caller-read";
import { mayEach } from "@sharadox/account-web-library/authorization-check";
import { LOCALES } from "@sharadox/sharadox-web-library/content/locale";
import { PRODUCT_APPLICATIONS } from "@sharadox/sharadox-web-library/content/product-application";
import { productAddresses } from "@sharadox/sharadox-web-library/utility/product-address";
import { productProxy } from "@sharadox/sharadox-web-library/utility/product-proxy";
import type {
  ProductGateOptions,
  ProductGatePass,
  ProductGateProxyOptions,
} from "@sharadox/sharadox-web-library/utility/product-gate/type";

type Environment = Record<string, string | undefined>;

/** What anyone may read besides account-web-library's `APPLICATION_PUBLIC_PATHS`: the brand's static files. */
const PRODUCT_PUBLIC_PATHS = ["/source/"];

/**
 * Whether anyone may read a path of a Sharadox product without signing in: only `/.well-known/security.txt`,
 * `/robots.txt`, the icons (`/favicon.ico`, `/icon.svg`, `/apple-icon.png`, the brand's files under `/source/`) and
 * Next.js's build files (`/_next/`). Everything else (the pages, llms.txt, openapi.json, the sitemap, the manifest,
 * the share cards, every API) is the signed-in accounts' the product lets in.
 *
 * @example
 * isPublicProductPath("/.well-known/security.txt"); // true
 * isPublicProductPath("/en/privacy"); // false
 */
export function isPublicProductPath(path: string): boolean {
  return isApplicationPublicPath(path, PRODUCT_PUBLIC_PATHS);
}

/**
 * The account site's cookies for its Accesses, which a product reads and never writes: production's
 * (`__Secure-access`, `__Secure-access-current`) apart from every other deployment's (`__Secure-development-…`), so a
 * session of one environment is never read by another.
 *
 * @example
 * productCookieNames({ VERCEL_ENV: "production" }).access; // "__Secure-access"
 */
export function productCookieNames(environment: Environment = process.env): { access: string; current: string } {
  return accessCookieNames(deploymentEnvironment(environment.VERCEL_ENV));
}

/**
 * Who may open a Sharadox product's site (owner's decision, 2026-12-28): only a Sharadox Account signed in on the
 * account site (or an Access of the product's own, a Bearer token) that the product lets in. Before anything is read
 * or drawn:
 *
 * - a public path (`isPublicProductPath`) or a route checking its own secret (`ownCheckPaths`) goes on;
 * - signed out, an API answers 401 (`{ "refused": "access" }`); anything else goes to the account site's sign-in on
 *   the same branch (307), coming back to it with its query, and the router's own reads get an empty 204 (followed in
 *   a script, the redirect would reach the account site cross-origin);
 * - not let in yet (the product's `closed` answer), an API answers 403 (`{ "refused": "closed" }`);
 * - not let in, or banned (the product's Action refused in `write`), the application's own pages go on (they draw the
 *   Not Open Yet page or the banned notice, Export kept), every other page is drawn as the application's home
 *   (`rewrite`), and every other file (llms.txt, openapi.json, the sitemap, the share cards) is refused (403, the
 *   reason of its `read`, or of its `write` when the Access may read);
 * - the API's other answers are its routes' own (a Ban keeps reading and exporting).
 *
 * @example
 * const answer = await productGate(request, { product: "calendar", database, applicationPath, applicationHome: "/calendar" });
 * if (answer instanceof Response) return answer;
 */
export async function productGate(
  request: NextRequest,
  {
    product,
    database,
    applicationPath,
    applicationHome,
    ownCheckPaths = [],
    environment = process.env,
    now,
  }: ProductGateOptions,
): Promise<Response | ProductGatePass> {
  const application = PRODUCT_APPLICATIONS.find((entry) => entry.rolePrefix === product)!;
  const { account, product: home } = productAddresses(product, environment);
  return answerApplicationGate(request, {
    readAccess: async (caller) =>
      (
        await readCallerAccess(caller, {
          database: await database(),
          applicationIdentifier: application.identifier,
          parentApplicationIdentifier: application.parentIdentifier,
          cookieNames: productCookieNames(environment),
          now,
        })
      ).access,
    readEntry: async (access) => {
      const [read, write] = await mayEach(await database(), {
        access,
        applicationIdentifier: application.identifier,
        ways: [
          { actionIdentifier: product, way: "read" },
          { actionIdentifier: product, way: "write" },
        ],
        now,
      });
      if (!read!.allowed) return { allowed: false, reason: read!.reason! };
      return write!.allowed ? { allowed: true } : { allowed: false, reason: write!.reason! };
    },
    signInAddress: (locale, back) =>
      `${account}/${locale}/authentication?return=${encodeURIComponent(`${home}${back}`)}`,
    locales: LOCALES,
    applicationPath,
    applicationHome,
    publicPaths: PRODUCT_PUBLIC_PATHS,
    ownCheckPaths,
  });
}

/**
 * A Sharadox product's whole proxy: `productGate` first, then, for whatever goes on, `productProxy`'s policy and
 * nonce (drawn as the gate's `rewrite` when it gives one). The site's `proxy.ts` returns it, with a matcher that
 * reaches every path but Next.js's build files, files with extensions included (llms.txt, openapi.json).
 *
 * @example
 * // src/proxy.ts
 * export function proxy(request: NextRequest) { return productGateProxy(request, { gate: CALENDAR_GATE }); }
 * export const config = { matcher: ["/((?!_next/).*)"] };
 */
export async function productGateProxy(
  request: NextRequest,
  { connect, gate }: ProductGateProxyOptions,
): Promise<Response> {
  const answer = await productGate(request, gate);
  if (answer instanceof Response) return answer;
  return productProxy(request, { connect, rewrite: answer.rewrite ?? undefined });
}
