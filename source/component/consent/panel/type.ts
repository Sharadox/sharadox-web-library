import type { ConsentPanelProperties } from "@sharadox/consent-web-library/consent-panel/type";

export interface ConsentPanelLoadedProperties {
  /** The panel's copy in the page's language. */
  copy: ConsentPanelProperties["copy"];
  /** Cookie Preferences was pressed before the panel loaded: it opens on the selection as soon as it is there. */
  reopen: boolean;
}
