import { ButtonLink } from "../../component/Button/Button";
import { LaunchKey } from "../../component/LunchKey/LaunchKey";
import { LandingHeader } from "./components/landingHeader";
import { Hero } from "./components/Hero";
import { CallToAction } from "./components/CallToAtion";
import { FeatureList } from "./components/FeatureList";
import { HowItWorks } from "./components/HowItWorks";
import styles from "./LandingPage.module.css";

export function LandingPage() {
  return (
    <div className={styles.page}>
      <LaunchKey label="LAUNCH KEY" className={styles.key}>
        <ButtonLink to="/login" variant="dark">Log in</ButtonLink>
        <ButtonLink to="/register" variant="outlineDark">Create account</ButtonLink>
      </LaunchKey>
      <LandingHeader />
      <main className={styles.main}>
        <Hero />
        <FeatureList/>
        <HowItWorks/>
        <CallToAction/>
      </main>
    </div>
  );
}