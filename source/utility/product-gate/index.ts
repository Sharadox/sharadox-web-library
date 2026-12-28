import { NextResponse, type NextRequest } from "next/server";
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

/** The files anyone may read: the security contact (RFC 9116), the crawlers' rules, and the icons. */
const PUBLIC_FILES = new Set([
  "/.well-known/security.txt",
  "/robots.txt",
  "/favicon.ico",
  "/icon.svg",
  "/apple-icon.png",
]);

/** The folders anyone may read: the brand's static files and Next.js's own build files (no data in either). */
const PUBLIC_FOLDERS = ["/source/", "/_next/"];

/** A file the site draws (a share card) rather than a page, whatever its name lacks. */
const DRAWN_FILE = /\/(?:opengraph|twitter)-image(?:[-/][^/]*)?$/;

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
  return PUBLIC_FILES.has(path) || PUBLIC_FOLDERS.some((folder) => path.startsWith(folder));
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
  const prefix = environment.VERCEL_ENV === "production" ? "__Secure-" : "__Secure-development-";
  return { access: `${prefix}access`, current: `${prefix}access-current` };
}

/** The language a path starts with, else the default one (the home before its redirect, a file at the root). */
const localeOf = (path: string) => {
  const first = path.split("/")[1]!;
  return LOCALES.isLocale(first) ? first : LOCALES.defaultLocale;
};

/** Whether a path is a page: it starts with a language, and names no file (an extension, a share card). */
const isPage = (path: string) => {
  const first = path.split("/")[1]!;
  return LOCALES.isLocale(first) && !/\.[A-Za-z0-9]+$/.test(path) && !DRAWN_FILE.test(path);
};

/** Whether a path is one of the routes that check their own secret (a prefix when it ends in `/`). */
const ownCheck = (path: string, paths: readonly string[]) =>
  paths.some((own) => (own.endsWith("/") ? path.startsWith(own) : path === own));

/**
 * Whether a script asks for the page (the router's prefetch or a client navigation's payload) rather than the browser
 * loading it, by the browser's Fetch Metadata (`Sec-Fetch-Dest`): Next.js takes its own router headers off before the
 * proxy sees them. Without the header (another client), it is a page load.
 */
const isRouterRead = (request: NextRequest) => {
  const destination = request.headers.get("sec-fetch-dest");
  return destination !== null && destination !== "document";
};

/** A refusal in JSON, never cached. */
const refuse = (status: 401 | 403, refused: string) =>
  NextResponse.json({ refused }, { status, headers: { "cache-control": "no-store" } });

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
): Promise<NextResponse | ProductGatePass> {
  const { pathname, search } = request.nextUrl;
  const go: ProductGatePass = { rewrite: null };
  if (isPublicProductPath(pathname) || ownCheck(pathname, ownCheckPaths)) return go;
  const application = PRODUCT_APPLICATIONS.find((entry) => entry.rolePrefix === product)!;
  const accounts = await database();
  const { access } = await readCallerAccess(request, {
    database: accounts,
    applicationIdentifier: application.identifier,
    parentApplicationIdentifier: application.parentIdentifier,
    cookieNames: productCookieNames(environment),
    now,
  });
  const api = pathname === "/api" || pathname.startsWith("/api/");
  if (!access) {
    if (api) return refuse(401, "access");
    if (isRouterRead(request)) return new NextResponse(null, { status: 204, headers: { "cache-control": "no-store" } });
    const { account, product: home } = productAddresses(product, environment);
    const back = encodeURIComponent(`${home}${pathname}${search}`);
    return NextResponse.redirect(`${account}/${localeOf(pathname)}/authentication?return=${back}`, 307);
  }
  const [read, write] = await mayEach(accounts, {
    access,
    applicationIdentifier: application.identifier,
    ways: [
      { actionIdentifier: product, way: "read" },
      { actionIdentifier: product, way: "write" },
    ],
    now,
  });
  if (api) return read!.allowed || read!.reason !== "closed" ? go : refuse(403, "closed");
  if (write!.allowed || applicationPath(pathname)) return go;
  if (isPage(pathname)) return { rewrite: `/${localeOf(pathname)}${applicationHome}` };
  return refuse(403, (read!.allowed ? write!.reason : read!.reason)!);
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
): Promise<NextResponse> {
  const answer = await productGate(request, gate);
  if (answer instanceof NextResponse) return answer;
  return productProxy(request, { connect, rewrite: answer.rewrite ?? undefined });
}
