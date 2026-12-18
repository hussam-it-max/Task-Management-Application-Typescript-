import { ButtonLink } from "../../../component/Button/Button";
import styles from "./CallToAction.module.css";

export function CallToAction() {
  return (
    <section className={styles.cta} aria-labelledby="cta-title">
      <div className={styles.text}>
        <p className={styles.eyebrow}>GO FOR LAUNCH</p>
        <h2 id="cta-title" className={styles.title}>
          Ready to clear
          <br />
          your list?
        </h2>
      </div>
      <ButtonLink to="/register" size="large">Create account</ButtonLink>
    </section>
  );
}