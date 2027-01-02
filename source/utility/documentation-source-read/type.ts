/** What the navigation needs of a library's documentation: its name, description and modules' names. */
export interface DocumentationIndexEntry {
  name: string;
  description: string;
  modules: readonly string[];
}
