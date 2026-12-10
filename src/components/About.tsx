import Link from "next/link";
import { StudioProcess } from "./Method";
import styles from "./About.module.css";

export const STUDIO_META = [
  "Founded: 2023",
  "Leadership: Marketing + AI Engineering",
  "Based in: United Kingdom",
] as const;

export const STUDIO_NARRATIVE = [
  "Pecunia Studios was founded by a marketing specialist and an AI specialist who shared a belief: modern businesses shouldn't have to choose between great marketing and great technology. The studio was built to bring both together.",
  "Marketing creates demand. Technology creates leverage. Data creates clarity. Automation creates capacity. The work is to connect them.",
] as const;

const STUDIO_MORE = [
  "Pecunia Studios works with ambitious businesses to build stronger digital ecosystems and to create systems capable of scaling with them.",
  "We're not interested in being another name on your supplier list. We're here to build what's next.",
] as const;

export function About() {
  return (
    <section
      className={`ps-section ${styles.section}`}
      aria-labelledby="about-page-heading"
    >
      <div className="ps-inner">
        <Link href="/#studio" className={styles.back}>
          ← Home
        </Link>
        <ul className={styles.meta}>
          {STUDIO_META.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <h1 id="about-page-heading" className={styles.title}>
          About Pecunia Studios
        </h1>
        <div className={styles.body}>
          {STUDIO_NARRATIVE.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {STUDIO_MORE.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <StudioProcess />
      </div>
    </section>
  );
}
