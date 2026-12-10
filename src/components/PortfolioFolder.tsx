"use client";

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
    const slide = reel?.querySelector<HTMLElement>(`[data-index="${index}"]`);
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
                    priority={active}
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

function MarketplaysCover() {
  return (
    <div className={styles.plate}>
      <svg
        className={styles.plateSvg}
        viewBox="0 0 1265 712"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id="mp-field" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#17483a" />
            <stop offset="55%" stopColor="#0d261d" />
            <stop offset="100%" stopColor="#071510" />
          </linearGradient>
          <linearGradient id="mp-stone" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1c4a3a" />
            <stop offset="100%" stopColor="#0f2e24" />
          </linearGradient>
        </defs>
        <rect width="1265" height="712" fill="url(#mp-field)" />
        <rect
          x="36"
          y="28"
          width="1193"
          height="656"
          fill="none"
          stroke="#d7e6dc"
          strokeOpacity="0.28"
        />
        <rect x="36" y="590" width="1193" height="94" fill="#071810" />
        {[0, 1, 2, 3, 4].map((row) => (
          <line
            key={row}
            x1="96"
            x2="1168"
            y1={612 + row * 16}
            y2={612 + row * 16}
            stroke="#d7e6dc"
            strokeOpacity={0.12 + row * 0.03}
          />
        ))}
        <polygon
          points="190,248 632,104 1074,248"
          fill="#12382c"
          stroke="#d7e6dc"
          strokeOpacity="0.72"
        />
        <polygon
          points="248,248 632,156 1016,248"
          fill="none"
          stroke="#d7e6dc"
          strokeOpacity="0.4"
        />
        <line
          x1="632"
          y1="104"
          x2="632"
          y2="248"
          stroke="#d7e6dc"
          strokeOpacity="0.35"
        />
        <rect
          x="180"
          y="248"
          width="904"
          height="54"
          fill="url(#mp-stone)"
          stroke="#d7e6dc"
          strokeOpacity="0.65"
        />
        {Array.from({ length: 16 }, (_, bay) => (
          <rect
            key={bay}
            x={214 + bay * 52}
            y={266}
            width="26"
            height="16"
            fill="none"
            stroke="#d7e6dc"
            strokeOpacity="0.55"
          />
        ))}
        {COLUMNS.slice(0, -1).map((x, bay) => {
          const next = COLUMNS[bay + 1];
          const left = x + 22;
          const right = next;
          const radius = (right - left) / 2;
          return (
            <path
              key={x}
              d={`M ${left} 384 A ${radius} ${radius} 0 0 0 ${right} 384 L ${right} 578 L ${left} 578 Z`}
              fill="#082018"
              stroke="#d7e6dc"
              strokeOpacity="0.75"
            />
          );
        })}
        {COLUMNS.map((x) => (
          <g key={x}>
            <rect
              x={x - 4}
              y={292}
              width="30"
              height="12"
              fill="#1c4a3a"
              stroke="#d7e6dc"
              strokeOpacity="0.7"
            />
            <rect
              x={x}
              y={300}
              width="22"
              height="278"
              fill="#14382c"
              stroke="#d7e6dc"
              strokeOpacity="0.82"
            />
            <rect
              x={x - 6}
              y={568}
              width="34"
              height="12"
              fill="#1c4a3a"
              stroke="#d7e6dc"
              strokeOpacity="0.7"
            />
          </g>
        ))}
        <Wing x={58} />
        <Wing x={1064} />
        {[150, 1078].map((x) => (
          <g key={x}>
            <line
              x1={x + 16}
              y1="430"
              x2={x + 16}
              y2="468"
              stroke="#9dccb4"
              strokeOpacity="0.55"
            />
            <rect
              x={x}
              y="468"
              width="32"
              height="110"
              fill="#0f3328"
              stroke="#9dccb4"
              strokeOpacity="0.5"
            />
          </g>
        ))}
      </svg>
      <p className={styles.plateLabel}>Illustrative cover</p>
    </div>
  );
}

function Wing({ x }: { x: number }) {
  return (
    <g>
      <rect
        x={x}
        y="392"
        width="150"
        height="186"
        fill="#102e24"
        stroke="#d7e6dc"
        strokeOpacity="0.6"
      />
      <path
        d={`M ${x + 18} 470 A 26 26 0 0 0 ${x + 70} 470 L ${x + 70} 560 L ${x + 18} 560 Z`}
        fill="#082018"
        stroke="#d7e6dc"
        strokeOpacity="0.65"
      />
      <path
        d={`M ${x + 82} 470 A 26 26 0 0 0 ${x + 134} 470 L ${x + 134} 560 L ${x + 82} 560 Z`}
        fill="#082018"
        stroke="#d7e6dc"
        strokeOpacity="0.65"
      />
    </g>
  );
}
