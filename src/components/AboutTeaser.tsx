import Link from "next/link";
import { STUDIO_META, STUDIO_NARRATIVE } from "./About";
import { StudioProcess } from "./Method";
import styles from "./AboutTeaser.module.css";

export function AboutTeaser() {
  return (
    <section
      id="studio"
      aria-labelledby="studio-heading"
      className={`ps-section ${styles.section}`}
    >
      {/* Keeps the existing homepage hash target on this band. */}
      <div id="about" className={styles.anchor} />
      <div className="ps-inner">
        <p className={styles.kicker}>Pecunia Studios</p>
        <h2 id="studio-heading" className={styles.title}>
          Studio
        </h2>
        <ul className={styles.meta}>
          {STUDIO_META.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <div className={styles.narrative}>
          {STUDIO_NARRATIVE.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <StudioProcess />
        <Link href="/about" className={styles.more}>
          About the studio
        </Link>
      </div>
    </section>
  );
}
