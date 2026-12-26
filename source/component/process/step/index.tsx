"use client";
import { motion, useTransform } from "motion/react";
import type { CSSProperties } from "react";
import styles from "./index.module.scss";
import type { StepProperties } from "@sharadox/sharadox-web-library/component/process/step/type";

/**
 * One process step: brightens as the line nears it (its words from the dimmest text color to their own, never by
 * opacity, so they keep their contrast), and lights its dot the moment the line reaches it.
 */
export function Step({ at, progress, number, title, text }: StepProperties) {
  const lit = useTransform(progress, [Math.max(0, at - 0.25), at], [0, 1]);
  const glow = useTransform(progress, [Math.max(0, at - 0.01), at], [0, 1]);
  return (
    <motion.div className={styles.step} style={{ "--lit": lit } as CSSProperties}>
      <motion.span className={styles.dot} style={{ opacity: glow }} data-dot aria-hidden />
      <span className={`monospace ${styles.number}`}>{number}</span>
      <h3>{title}</h3>
      <p>{text}</p>
    </motion.div>
  );
}
