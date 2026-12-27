import type { SubApplicationSetUp } from "@sharadox/account-web-library/sub-application-set-up/type";

/**
 * A Sharadox product's declaration in the account system: account-web-library's `SubApplicationSetUp`, with `closed`
 * always said (account-web-library 0.41.0 and later read it; a closed Application lets in only its owner and the
 * accounts its entry Role `<rolePrefix>-entry` holds). Declared here so the data needs no newer account-web-library.
 *
 * @example
 * const product: ProductApplicationSetUp = { ...CALENDAR_APPLICATION, closed: false };
 */
export type ProductApplicationSetUp = SubApplicationSetUp & { readonly closed: boolean };
