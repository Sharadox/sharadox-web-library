export interface SectionHeadProperties {
  eyebrow: string;
  /** The title; a line break ("\n") in it is kept, and then it isn't narrowed. */
  title: string;
  /** A sentence or two under the title. */
  text?: string;
  /** The title's heading level: 2 (a section of a page) by default, 1 when the section is the page itself. */
  level?: 1 | 2;
}
