import type { DocumentationRepository } from "@sharadox/sharadox-web-library/content/documentation-root";
import type { Locale } from "@sharadox/sharadox-web-library/content/locale/type";

export interface DocumentationModulePageProperties {
  locale: Locale;
  repository: DocumentationRepository;
  /** The module's path under the library's `source/` (`icon`, `component/logo`). */
  module: string;
}
