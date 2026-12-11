import styles from "./CtaStrip.module.css";

export function CtaStrip() {
  return (
    <div className={styles.ctaStrip}>
      <p className={styles.copy}>
        Ready to build or upgrade your system? Talk directly to the founders.
      </p>
      <div className={styles.actions}>
        <a className={styles.email} href="mailto:info@pecuniastudios.co.uk">
          info@pecuniastudios.co.uk
        </a>
        <a className={styles.project} href="#scoped-enquiry">
          Start a project →
        </a>
      </div>
    </div>
  );
}
