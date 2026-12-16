import { demoMissions, demoStages } from "../demoMission";
import styles from "./MissionConsole.module.css";

export function MissionConsole() {
  const mission = demoMissions[0];
  if (!mission) return null;

  return (
    <section className={styles.console} aria-label="Example mission">
      <div className={styles.top}>
        <span>EXAMPLE MISSION · {mission.id}</span>
        <span className={styles[`priority${mission.priority}`]}>{mission.priority} PRIORITY</span>
      </div>

      <div className={styles.countdown}>
        <span className={styles.tminus}>T-MINUS</span>
        <span className={styles.clock}>03:12:45</span>
        <span className={styles.missionTitle}>{mission.title}</span>
      </div>

      <ul className={styles.stages}>
        {demoStages.map((stage) => (
          <li key={stage.label} className={styles.stage}>
            <span className={styles.stageLabel}>{stage.label}</span>
            <span className={styles.stageTitle}>{stage.title}</span>
            <span className={styles.track} aria-hidden="true">
              <span className={`${styles.bar} ${styles[stage.tone]}`} style={{ width: `${stage.progress}%` }} />
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}