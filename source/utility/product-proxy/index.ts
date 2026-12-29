import { NextResponse, type NextRequest } from "next/server";
import { createNonce } from "@sharadox/web-library/security/content-security-policy";
import { productContentSecurityPolicy } from "@sharadox/sharadox-web-library/utility/product-security-header";
import type { ProductProxyOptions } from "@sharadox/sharadox-web-library/utility/product-proxy/type";

/** The request header that hands a page its nonce (`readNonce`), for the inline pieces it writes itself. */
export const NONCE_HEADER = "x-nonce";

/** The request header that hands a page its own path (`readPath`): a not-found page gets no route parameters. */
export const PATH_HEADER = "x-path";

/**
 * A Sharadox product site's proxy: every page gets its own strict Content-Security-Policy with a new nonce
 * (`productContentSecurityPolicy`): only scripts carrying it run, which Next.js puts on its own when it finds the
 * policy in the request. The account site of the request's branch is the one other origin allowed. The page also gets
 * its own path (`PATH_HEADER`), for a not-found page drawn on the server (`readPath`). The site's
 * `proxy.ts` calls it and keeps its own `config` (Next.js reads the matcher from that file). `connect` adds exact
 * https origins the page itself reaches (`productContentSecurityPolicy`'s, to `connect-src` only). `rewrite` draws another
 * path of the site instead, at the same address (`productGateProxy`'s, for a page closed to the account).
 *
 * @example
 * // src/proxy.ts
 * export function proxy(request: NextRequest) { return productProxy(request); }
 * // a product reaching another service from the browser:
 * productProxy(request, { connect: ["https://api.pwnedpasswords.com"] });
 * export const config = { matcher: ["/((?!_next/|.*\\.[A-Za-z0-9]+$).*)"] };
 */
export function productProxy(request: NextRequest, { connect, rewrite }: ProductProxyOptions = {}): NextResponse {
  const nonce = createNonce();
  const policy = productContentSecurityPolicy({
    nonce,
    connect,
    host: request.nextUrl.hostname,
    development: process.env.NODE_ENV === "development",
  });
  const headers = new Headers(request.headers);
  headers.set(NONCE_HEADER, nonce);
  headers.set(PATH_HEADER, request.nextUrl.pathname);
  headers.set("Content-Security-Policy", policy);
  const response = rewrite
    ? NextResponse.rewrite(new URL(rewrite, request.nextUrl), { request: { headers } })
    : NextResponse.next({ request: { headers } });
  response.headers.set("Content-Security-Policy", policy);
  return response;
}
