import styles from "./LandingHeader.module.css";

export function LandingHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.brand}>
        <span className={styles.logo}>TASKLY</span>
        <span className={styles.status}>
          <span className={styles.light} aria-hidden="true" />
          ALL SYSTEMS GO
        </span>
      </div>
      <nav aria-label="Main">
        <ul className={styles.links}>
          <li><a href="#idea">THE IDEA</a></li>
          <li><a href="#how">HOW IT WORKS</a></li>
        </ul>
      </nav>
    </header>
  );
}