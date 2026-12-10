import Link from "next/link";
import {
  GROWTH_STACK_HEADING,
  GROWTH_STACK_INTRO,
  GROWTH_STACK_KICKER,
  growthStack,
  servicePath,
} from "@/data/growth-stack";
import { Breadcrumb } from "./service/Breadcrumb";
import { ServiceNav } from "./service/ServiceNav";
import styles from "./service/service.module.css";

export function Services() {
  return (
    <div className={styles.shell}>
      <ServiceNav />
      <div className={`${styles.page} ${styles.index}`}>
        <Breadcrumb
          items={[{ label: "Home", href: "/" }, { label: "Services" }]}
        />
        <p className={styles.eyebrow}>{GROWTH_STACK_KICKER}</p>
        <h1 className={styles.title}>{GROWTH_STACK_HEADING}</h1>
        <p className={styles.strap}>{GROWTH_STACK_INTRO}</p>
        <ul className={styles.indexList}>
          {growthStack.map((system) => (
            <li key={system.slug}>
              <Link href={servicePath(system.slug)}>
                <span className={styles.indexNumber}>{system.number}</span>
                <span className={styles.indexCopy}>
                  <h2>{system.name}</h2>
                  <p>{system.description}</p>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
