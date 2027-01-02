import type { DocumentationRepository } from "@sharadox/sharadox-web-library/content/documentation-root";
import type { Locale } from "@sharadox/sharadox-web-library/content/locale/type";

export interface DocumentationLibraryPageProperties {
  locale: Locale;
  repository: DocumentationRepository;
}
