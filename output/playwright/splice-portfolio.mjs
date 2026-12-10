import fs from "node:fs";

const path = "src/components/PortfolioFolder.tsx";
const src = fs.readFileSync(path, "utf8");
const at = src.indexOf("function MarketplaysCover");
if (at < 0) throw new Error("MarketplaysCover missing");

const head = `"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { type PortfolioStudy } from "@/data/case-studies";
import styles from "./PortfolioFolder.module.css";

type PortfolioFolderProps = {
  studies: readonly PortfolioStudy[];
  index: number;
  reducedMotion: boolean;
  paused: boolean;
  onPausedChange: (paused: boolean) => void;
};

const COLUMNS = [231, 361, 491, 621, 751, 881, 1011];

export function PortfolioFolder({
  studies,
  index,
  reducedMotion,
  paused,
  onPausedChange,
}: PortfolioFolderProps) {
  const reelRef = useRef<HTMLDivElement>(null);
  const total = studies.length;
  const totalLabel = String(total).padStart(2, "0");

  useEffect(() => {
    const reel = reelRef.current;
    const slide = reel?.querySelector<HTMLElement>(\`[data-index="\${index}"]\`);
    if (!reel || !slide) return;
    reel.scrollTo({
      left: slide.offsetLeft,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }, [index, reducedMotion]);

  return (
    <div id="work-archive" className={styles.archive}>
      <div
        ref={reelRef}
        className={styles.reel}
        aria-label="Portfolio"
        onPointerEnter={() => onPausedChange(true)}
        onPointerLeave={() => onPausedChange(false)}
      >
        {studies.map((study, studyIndex) => {
          const active = studyIndex === index;
          return (
            <article
              key={study.url}
              className={styles.study}
              data-index={studyIndex}
              aria-hidden={active ? undefined : true}
              aria-labelledby={active ? "work-study-title" : undefined}
            >
              <div className={styles.preview}>
                {study.image ? (
                  <Image
                    src={study.image.src}
                    alt={study.image.alt}
                    width={study.image.width}
                    height={study.image.height}
                    className={styles.shot}
                    sizes="(min-width: 900px) 640px, 100vw"
                    draggable={false}
                  />
                ) : (
                  <MarketplaysCover />
                )}
              </div>
              <div className={styles.details}>
                <p className={styles.index}>
                  {study.number} / {totalLabel}
                </p>
                <h2
                  id={active ? "work-study-title" : undefined}
                  className={styles.name}
                >
                  {study.name}
                </h2>
                <p className={styles.description}>{study.description}</p>
                <a
                  className={styles.visit}
                  href={study.url}
                  target="_blank"
                  rel="noreferrer"
                  tabIndex={active ? undefined : -1}
                >
                  Visit site <span aria-hidden="true">↗</span>
                  <span className={styles.srOnly}> (opens in a new tab)</span>
                </a>
              </div>
            </article>
          );
        })}
      </div>
      <p className={styles.position}>
        <span aria-hidden="true">
          {index + 1} / {total}
          {paused ? " · Paused" : ""}
        </span>
        <span className={styles.srOnly}>
          {studies[index]?.name}, {index + 1} of {total}
          {paused ? ", paused" : ", advances every 30 seconds"}
        </span>
      </p>
    </div>
  );
}

`;

fs.writeFileSync(path, head + src.slice(at));
console.log("ok", (head + src.slice(at)).split("\n").length);
