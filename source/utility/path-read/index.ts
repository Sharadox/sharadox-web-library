import { headers } from "next/headers";
import { PATH_HEADER } from "@sharadox/sharadox-web-library/utility/product-proxy";

/**
 * The page's path, which `productProxy` put in the request, for a not-found page drawn on the server (it gets no route
 * parameters: its language and the address that failed come from here); the home page ("/") where the proxy doesn't
 * run. Reading the request makes the page render for each visit.
 *
 * @example
 * const { locale, path } = LOCALES.splitPath(await readPath());
 */
export async function readPath(): Promise<string> {
  return (await headers()).get(PATH_HEADER) ?? "/";
}
