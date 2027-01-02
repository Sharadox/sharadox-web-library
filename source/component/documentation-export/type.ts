import type { DocumentationExport } from "@sharadox/library-build-web-library/documentation-read/type";
import type { Locale } from "@sharadox/sharadox-web-library/content/locale/type";

export interface DocumentationExportProperties {
  locale: Locale;
  item: DocumentationExport;
  /** Its heading's level: 2 on a module's page, 3 under a piece's API. */
  level: 2 | 3;
}
