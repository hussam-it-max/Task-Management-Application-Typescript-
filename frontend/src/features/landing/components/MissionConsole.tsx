import { useState } from "react";
import { Button } from "../../../component/Button/Button";
import { CountdownClock } from "../../../component/CountdownClock/CountdownClock";
import { demoMissions, demoStages } from "../demoMission";
import styles from "./MissionConsole.module.css";

export function MissionConsole() {
  const [missionIndex, setMissionIndex] = useState(0);
  const mission = demoMissions[missionIndex];
  if (!mission) return null;

  const showNextMission = () => {
    setMissionIndex((current) => (current + 1) % demoMissions.length);
  };

  return (
    <section className={styles.console} aria-label="Example mission">
      <div className={styles.top}>
        <span>EXAMPLE MISSION · {mission.id}</span>
        <span className={styles[`priority${mission.priority}`]}>{mission.priority} PRIORITY</span>
      </div>

      <div className={styles.countdown}>
        <span className={styles.tminus}>T-MINUS</span>
        <CountdownClock key={mission.id} seconds={mission.secondsLeft} loop className={styles.clock} />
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

      <Button variant="mono" onClick={showNextMission} className={styles.next}>
        NEXT MISSION →
      </Button>
    </section>
  );
}