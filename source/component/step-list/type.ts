/** One step: its name and what happens in it. */
export interface Step {
  key: string;
  title: string;
  text: string;
}

export interface StepListProperties {
  steps: readonly Step[];
  /** The list's accessible name (the section's title). */
  label: string;
}
