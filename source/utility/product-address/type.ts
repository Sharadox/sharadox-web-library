/** The addresses of the Sharadox sites a product's site links to, all on the deployment's own branch. */
export interface ProductAddresses {
  /** sharadox.com: the bar's sections, the license, the owner's logo. */
  main: string;
  /** account.sharadox.com: signing in, the session the bar reads, Account Settings. */
  account: string;
  /** `<product>.sharadox.com`: the product's own site. */
  product: string;
}
