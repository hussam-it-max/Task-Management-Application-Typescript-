import styles from "./FeatureList.module.css";

const features = [
  "Title and description",
  "Priority and due time",
  "Filters",
  "Status control",
  "Secure login",
];

export function FeatureList() {
  return (
    <ul className={styles.list} aria-label="Features">
      {features.map((feature) => (
        <li key={feature} className={styles.item}>
          <svg className={styles.check} viewBox="0 0 16 16" aria-hidden="true">
            <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {feature}
        </li>
      ))}
    </ul>
  );
}