import type { ReactNode } from "react";
import { Link } from "react-router";
import styles from "./AuthLayout.module.css";

type AuthLayoutProps = {
  eyebrow: string;
  title: string;
  children: ReactNode;
  footer: ReactNode;
};

export function AuthLayout({ eyebrow, title, children, footer }: AuthLayoutProps) {
  return (
    <div className={styles.page}>
      <Link to="/" className={styles.logo}>TASKLY</Link>
      <main className={styles.card}>
        <p className={styles.eyebrow}>{eyebrow}</p>
        <h1 className={styles.title}>{title}</h1>
        {children}
        <p className={styles.footer}>{footer}</p>
      </main>
    </div>
  );
}