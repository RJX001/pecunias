import Link from "next/link";
import {
  GROWTH_STACK_HEADING,
  GROWTH_STACK_INTRO,
  GROWTH_STACK_KICKER,
  growthStack,
  servicePath,
} from "@/data/growth-stack";
import styles from "./GrowthStack.module.css";

export function GrowthStack() {
  return (
    <section
      id="services"
      className={styles.section}
      aria-labelledby="services-heading"
    >
      <div className={styles.layout}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>{GROWTH_STACK_KICKER}</p>
          <h2 id="services-heading" className={styles.heading}>
            {GROWTH_STACK_HEADING}
          </h2>
          <p className={styles.support}>{GROWTH_STACK_INTRO}</p>
          <Link href="/services" className={styles.viewAll}>
            View all services <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <ul className={styles.rows}>
          {growthStack.map((service) => (
            <li key={service.slug}>
              <Link href={servicePath(service.slug)} className={styles.row}>
                <span className={styles.number}>{service.number}</span>
                <span className={styles.copy}>
                  <span className={styles.name}>{service.name}</span>
                  <span className={styles.summary}>{service.description}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
