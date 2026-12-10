import { approachStages, type ApproachStage } from "@/data/approach";
import styles from "./service.module.css";

function splitTitle(title: string) {
  const marker = " — ";
  const at = title.indexOf(marker);
  if (at === -1) return { number: "", label: title };
  return { number: title.slice(0, at), label: title.slice(at + marker.length) };
}

export function ProcessSteps({
  stages = approachStages,
}: {
  stages?: readonly ApproachStage[];
}) {
  return (
    <ol className={styles.process}>
      {stages.map((stage) => {
        const { number, label } = splitTitle(stage.title);
        return (
          <li key={stage.title} className={styles.step}>
            {number ? <span className={styles.stepNumber}>{number}</span> : null}
            <h3>{label}</h3>
            {stage.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </li>
        );
      })}
    </ol>
  );
}
