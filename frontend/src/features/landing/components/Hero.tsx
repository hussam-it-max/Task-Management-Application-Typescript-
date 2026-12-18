import { ButtonLink } from "../../../component/Button/Button";
import { MissionConsole } from "./MissionConsole";
import styles from "./Hero.module.css";
import { FeatureList } from "./FeatureList";

export function Hero() {
  return (
    <section id="idea" className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.text}>
        <p className={styles.eyebrow}>MISSION CONTROL FOR YOUR TO-DO LIST</p>
      <h1 id="hero-title" className={styles.title}>
  Make it
  <br />
  <span className={styles.nowrap}>
    happen<span className={styles.dot}>.</span>
  </span>
</h1>
        <p className={styles.intro}>
          Taskly is one simple place to capture everything you need to do. Give each task a title, a
          description, a priority and a due time, then filter your list and move every task from To do
          to Done.
        </p>
        <div className={styles.actions}>
          <ButtonLink to="/register">Create account</ButtonLink>
          <ButtonLink to="/login" variant="outline">Log in</ButtonLink>
        </div>
      </div>

      <div className={styles.visual}>
        <MissionConsole />
      </div>
       <div className={styles.features}>
        <FeatureList />
      </div>

    </section>
  );
}