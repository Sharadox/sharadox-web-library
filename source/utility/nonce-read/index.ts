import { headers } from "next/headers";
import { NONCE_HEADER } from "@sharadox/sharadox-web-library/utility/product-proxy";

/**
 * This page's nonce, which `productProxy` put in the request, for the inline script and style elements the page
 * writes itself; none where the proxy doesn't run. Reading the request makes the page render for each visit, which a
 * nonce needs.
 *
 * @example
 * <StyleScript nonce={await readNonce()} />
 */
export async function readNonce(): Promise<string | undefined> {
  return (await headers()).get(NONCE_HEADER) ?? undefined;
}
