import type { ReactNode } from "react";
import styles from "./LaunchKey.module.css";

type LaunchKeyProps = {
  label: string;
  children: ReactNode;
  className?: string;
};

export function LaunchKey({ label, children, className }: LaunchKeyProps) {
  return (
    <div className={[styles.key, className].filter(Boolean).join(" ")}>
      <div className={styles.lanyard} aria-hidden="true" />
      <section className={styles.card} aria-label={label}>
        <div className={styles.header}>
          <span>{label}</span>
          <span className={styles.slot} aria-hidden="true" />
        </div>
        {children}
      </section>
    </div>
  );
}