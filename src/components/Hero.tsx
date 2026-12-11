"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import {
  HERO_EXPLORE,
  HERO_EYEBROW,
  HERO_START,
  HERO_SUBHEAD,
  HERO_TITLE,
} from "@/data/hero-headlines";
import { caseStudies } from "@/data/case-studies";
import { PortfolioFolder } from "./PortfolioFolder";
import styles from "./Hero.module.css";

const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";
const ADVANCE_MS = 30_000;

function subscribeReduced(onStoreChange: () => void) {
  const query = window.matchMedia(REDUCED_QUERY);
  query.addEventListener("change", onStoreChange);
  return () => query.removeEventListener("change", onStoreChange);
}

function getReduced() {
  return window.matchMedia(REDUCED_QUERY).matches;
}

export function Hero() {
  const reduced = useSyncExternalStore(subscribeReduced, getReduced, () => false);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduced || paused) return;
    const id = window.setTimeout(() => {
      setIndex((current) => (current + 1) % caseStudies.length);
    }, ADVANCE_MS);
    return () => window.clearTimeout(id);
  }, [reduced, paused, index]);

  return (
    <section id="work" className={styles.stage} aria-labelledby="work-heading">
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>{HERO_EYEBROW}</p>
          <h1 id="work-heading" className={styles.title}>
            {HERO_TITLE}
          </h1>
          <p className={styles.subhead}>{HERO_SUBHEAD}</p>
          <div className={styles.actions}>
            <a className={styles.start} href="#scoped-enquiry">
              {HERO_START}
            </a>
            <a className={styles.explore} href="#work-archive">
              {HERO_EXPLORE}
            </a>
          </div>
          <ul className={styles.pills} aria-label="Case studies">
            {caseStudies.map((study, studyIndex) => (
              <li key={study.url}>
                <button
                  type="button"
                  className={styles.pill}
                  data-site={studyIndex}
                  aria-pressed={index === studyIndex}
                  aria-controls="work-archive"
                  onClick={() => setIndex(studyIndex)}
                >
                  <span className={styles.pillNumber}>{study.number}</span>
                  {study.shortName}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <PortfolioFolder
          studies={caseStudies}
          index={index}
          reducedMotion={reduced}
          paused={paused}
          onPausedChange={setPaused}
          onIndexChange={setIndex}
        />
      </div>
    </section>
  );
}
