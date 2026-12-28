import type { mayEach } from "@sharadox/account-web-library/authorization-check";
import type { ProductContentSecurityPolicyOptions } from "@sharadox/sharadox-web-library/utility/product-security-header/type";

/** How a Sharadox product's proxy closes the site to anyone its account system doesn't let in. */
export interface ProductGateOptions {
  /** The product's label, its address's first part and its Action (`calendar`, `credentials`). */
  product: "calendar" | "credentials";
  /** The Sharadox Account's database (its `account` schema), asked for only when a request isn't public. */
  database: () => Promise<Parameters<typeof mayEach>[0]>;
  /**
   * Whether a path (with its language) is one of the application's own areas, whose pages draw a closed or banned
   * account themselves (the Not Open Yet page, a banned notice, Export kept for a Ban).
   */
  applicationPath: (path: string) => boolean;
  /** The application's home after the language (`/calendar`, `/vault`), drawn for a closed or banned account's other pages. */
  applicationHome: string;
  /**
   * Paths (or path prefixes ending in `/`) of routes that check their own secret and never a session: the daily cron,
   * the reminder queue, the test-only routes. None by default.
   */
  ownCheckPaths?: readonly string[];
  /** The environment (`VERCEL_ENV` names the cookies; the branch names the addresses). `process.env` by default. */
  environment?: Record<string, string | undefined>;
  /** The time Accesses are checked against, for tests. Now by default. */
  now?: number;
}

/** What a product's proxy adds to its policy, and its gate. */
export interface ProductGateProxyOptions {
  /** Other exact https origins the page connects to itself (`productProxy`'s). */
  connect?: ProductContentSecurityPolicyOptions["connect"];
  /** Who may open the site (`productGate`). */
  gate: ProductGateOptions;
}

/** What the gate decides for a request that goes on: as it is, or drawn as another page of the site. */
export type ProductGatePass = { rewrite: string | null };
