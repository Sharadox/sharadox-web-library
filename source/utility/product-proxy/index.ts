import { NextResponse, type NextRequest } from "next/server";
import { createNonce } from "@sharadox/web-library/security/content-security-policy";
import { productContentSecurityPolicy } from "@sharadox/sharadox-web-library/utility/product-security-header";

/** The request header that hands a page its nonce (`readNonce`), for the inline pieces it writes itself. */
export const NONCE_HEADER = "x-nonce";

/**
 * A Sharadox product site's proxy: every page gets its own strict Content-Security-Policy with a new nonce
 * (`productContentSecurityPolicy`): only scripts carrying it run, which Next.js puts on its own when it finds the
 * policy in the request. The account site of the request's branch is the one other origin allowed. The site's
 * `proxy.ts` calls it and keeps its own `config` (Next.js reads the matcher from that file).
 *
 * @example
 * // src/proxy.ts
 * export function proxy(request: NextRequest) { return productProxy(request); }
 * export const config = { matcher: ["/((?!_next/|.*\\.[A-Za-z0-9]+$).*)"] };
 */
export function productProxy(request: NextRequest): NextResponse {
  const nonce = createNonce();
  const policy = productContentSecurityPolicy({
    nonce,
    host: request.nextUrl.hostname,
    development: process.env.NODE_ENV === "development",
  });
  const headers = new Headers(request.headers);
  headers.set(NONCE_HEADER, nonce);
  headers.set("Content-Security-Policy", policy);
  const response = NextResponse.next({ request: { headers } });
  response.headers.set("Content-Security-Policy", policy);
  return response;
}
