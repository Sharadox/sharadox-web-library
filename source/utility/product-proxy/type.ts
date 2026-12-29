import type { ProductContentSecurityPolicyOptions } from "@sharadox/sharadox-web-library/utility/product-security-header/type";

/** What a product's proxy adds to its policy. */
export interface ProductProxyOptions {
  /** Other exact https origins the page connects to itself, in `connect-src` only; none by default. */
  connect?: ProductContentSecurityPolicyOptions["connect"];
  /** Another path of the site to draw instead (the page asked keeps its address and its `PATH_HEADER`); none by default. */
  rewrite?: string;
}
