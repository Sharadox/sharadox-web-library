export interface CornerLogoProperties {
  /** What it draws: the Sharadox `logotype` (the icon and the name) or the owner's `icon` alone. */
  part: "logotype" | "icon";
  /** Its class, on each drawing (its size). */
  className?: string;
}
