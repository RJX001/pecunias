"use client";

import { useId, useState } from "react";
import { approachStages } from "@/data/approach";
import styles from "./Method.module.css";

function stageParts(title: string) {
  const match = /^(\d+)\s+(.+)$/.exec(title);
  if (!match) return { number: "", label: title };
  return { number: match[1], label: match[2] };
}

export function StudioProcess() {
  const baseId = useId();
  const [open, setOpen] = useState<boolean[]>(() =>
    approachStages.map(() => false),
  );

  return (
    <div className={styles.process}>
      <h3 className={styles.heading}>Process</h3>
      <ol className={styles.list}>
        {approachStages.map((stage, index) => {
          const expanded = open[index] ?? false;
          const buttonId = `${baseId}-stage-${index}`;
          const panelId = `${baseId}-panel-${index}`;
          const { number, label } = stageParts(stage.title);
          return (
            <li key={stage.title} className={styles.item}>
              <button
                type="button"
                id={buttonId}
                className={styles.trigger}
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() =>
                  setOpen((current) =>
                    current.map((value, item) =>
                      item === index ? !value : value,
                    ),
                  )
                }
              >
                {number ? <span className={styles.number}>{number}</span> : null}
                <span className={styles.stageTitle}>{label}</span>
                <span className={styles.marker} aria-hidden="true">
                  {expanded ? "–" : "+"}
                </span>
              </button>
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                hidden={!expanded}
                className={styles.panel}
              >
                {stage.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/**
 * The homepage studio band renders these four stages.
 * This export stays empty so the page does not show a second process.
 */
export function Method() {
  return null;
}
