import styles from "./HowItWorks.module.css";

const steps = [
  { number: 3, title: "Add a task", text: "Give it a title, a description, a priority and a due time." },
  { number: 2, title: "Filter and focus", text: "Narrow the list by status, priority or date to see what matters now." },
  { number: 1, title: "Move it along", text: "Switch a task between To do, In progress and Done in one tap." },
];

export function HowItWorks() {
  return (
    <section id="how" className={styles.section} aria-labelledby="how-title">
  <h2 id="how-title" className={styles.title}>
  How it works:{" "}
  <span className={styles.nowrap}>
    3, 2, 1<span className={styles.dots}>…</span>
  </span>
</h2>
      <ol className={styles.steps}>
        {steps.map((step) => (
          <li key={step.number} className={`${styles.step} ${step.number === 1 ? styles.liftoff : ""}`}>
            <span className={styles.number} aria-hidden="true">{step.number}</span>
            <h3 className={styles.stepTitle}>{step.title}</h3>
            <p className={styles.stepText}>{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}