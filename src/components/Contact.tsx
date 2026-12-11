"use client";

import {
  FormEvent,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { FINAL_CTA } from "@/data/homepage-copy";
import { SERVICE_OPTIONS } from "@/lib/contact-schema";
import { Magnetic } from "./Magnetic";
import { Testimonials } from "./Testimonials";
import styles from "./Contact.module.css";

type Status = "idle" | "submitting" | "success" | "error";

type ContactFormState = {
  name: string;
  businessName: string;
  email: string;
  service: string;
  details: string;
};

const EMPTY_FORM: ContactFormState = {
  name: "",
  businessName: "",
  email: "",
  service: "",
  details: "",
};

function serviceFromQuery(param: string | null): string {
  if (param === null || !/^[0-5]$/.test(param)) return "";
  const option = SERVICE_OPTIONS[Number(param)];
  if (!option || option === "Not sure yet") return "";
  return option;
}

function subscribeToLocation(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  return () => window.removeEventListener("popstate", onChange);
}

function queriedServiceSnapshot() {
  return serviceFromQuery(new URLSearchParams(window.location.search).get("service"));
}

function Field({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={id}>
        {label}
      </label>
      {children}
    </div>
  );
}

export function Contact() {
  const queriedService = useSyncExternalStore(
    subscribeToLocation,
    queriedServiceSnapshot,
    () => "",
  );
  const [form, setForm] = useState(EMPTY_FORM);
  const [serviceTouched, setServiceTouched] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const successRef = useRef<HTMLDivElement>(null);
  const enquiryRef = useRef<HTMLDivElement>(null);
  const service = serviceTouched ? form.service : queriedService;

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  useEffect(() => {
    const enquiry = enquiryRef.current;
    if (!enquiry) return;

    let fallback = 0;

    const clearArrived = () => {
      window.clearTimeout(fallback);
      enquiry.removeAttribute("data-arrived");
    };

    const markArrived = () => {
      const already = enquiry.getAttribute("data-arrived") === "true";
      enquiry.setAttribute("data-arrived", "true");
      if (already) {
        enquiry.style.animation = "none";
        void enquiry.offsetWidth;
        enquiry.style.removeProperty("animation");
      }
      window.clearTimeout(fallback);
      fallback = window.setTimeout(clearArrived, 1200);
    };

    const syncFromHash = () => {
      if (window.location.hash === "#scoped-enquiry") markArrived();
      else clearArrived();
    };

    const onClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest('a[href$="#scoped-enquiry"]');
      if (!link) return;
      markArrived();
    };

    const onAnimationEnd = (event: AnimationEvent) => {
      if (event.target !== enquiry) return;
      clearArrived();
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    document.addEventListener("click", onClick, true);
    enquiry.addEventListener("animationend", onAnimationEnd);

    return () => {
      window.clearTimeout(fallback);
      window.removeEventListener("hashchange", syncFromHash);
      document.removeEventListener("click", onClick, true);
      enquiry.removeEventListener("animationend", onAnimationEnd);
    };
  }, []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    setStatus("submitting");
    setMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          businessName: form.businessName,
          email: form.email,
          service,
          details: form.details,
        }),
      });

      const data: unknown = await response.json().catch(() => null);
      const errorMessage =
        data &&
        typeof data === "object" &&
        "error" in data &&
        typeof data.error === "string"
          ? data.error
          : "Something went wrong. Please try again.";

      if (!response.ok) {
        setStatus("error");
        setMessage(errorMessage);
        return;
      }

      setStatus("success");
      setForm(EMPTY_FORM);
      setServiceTouched(true);
      setMessage("Request received. We'll come back with a scoped proposal.");
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  }

  const submitting = status === "submitting";

  return (
    <section id="contact" className={styles.section} aria-labelledby="contact-heading">
      <div className={styles.inner}>
        <div className={styles.copy}>
          <h2 id="contact-heading" className={styles.headline}>
            {FINAL_CTA.headline}
          </h2>
          <p className={styles.support}>{FINAL_CTA.support}</p>
          <Testimonials />
        </div>

        <div
          id="scoped-enquiry"
          ref={enquiryRef}
          className={styles.enquiry}
        >
          <h3 id="contact-form-title" className={styles.enquiryHeading}>
            Start a project.
          </h3>
          <p className={styles.emailLine}>
            Or email{" "}
            <a
              className={styles.emailLink}
              href="mailto:info@pecuniastudios.co.uk"
            >
              info@pecuniastudios.co.uk
            </a>
            .
          </p>
          {status === "success" ? (
            <div
              ref={successRef}
              className={styles.success}
              role="status"
              tabIndex={-1}
            >
              <p className={styles.kicker}>Received</p>
              <p className={styles.title}>Request received.</p>
              <p className={styles.body}>{message}</p>
            </div>
          ) : (
            <form
              onSubmit={onSubmit}
              className={styles.form}
              aria-labelledby="contact-form-title"
              aria-describedby={status === "error" ? "contact-error" : undefined}
            >
              <Field id="contact-name" label="Name">
                <input
                  id="contact-name"
                  className={styles.control}
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  maxLength={120}
                  placeholder="Your name"
                  disabled={submitting}
                  value={form.name}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      name: event.target.value,
                    }))
                  }
                />
              </Field>

              <Field id="contact-email" label="Email">
                <input
                  id="contact-email"
                  className={styles.control}
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  required
                  maxLength={254}
                  placeholder="you@business.co.uk"
                  disabled={submitting}
                  value={form.email}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      email: event.target.value,
                    }))
                  }
                />
              </Field>

              <Field id="contact-business" label="Business">
                <input
                  id="contact-business"
                  className={styles.control}
                  name="businessName"
                  type="text"
                  autoComplete="organization"
                  maxLength={160}
                  placeholder="Business name"
                  disabled={submitting}
                  value={form.businessName}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      businessName: event.target.value,
                    }))
                  }
                />
              </Field>

              <Field id="contact-service" label="Service">
                <div className={styles.selectWrap}>
                  <select
                    id="contact-service"
                    className={`${styles.control} ${styles.select}`}
                    name="service"
                    required
                    disabled={submitting}
                    value={service}
                    onChange={(event) => {
                      const next = event.target.value;
                      setServiceTouched(true);
                      setForm((current) => ({
                        ...current,
                        service: next,
                      }));
                    }}
                  >
                    <option value="">Select a service</option>
                    {SERVICE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  <svg
                    className={styles.chevron}
                    viewBox="0 0 12 8"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M1 1.25 6 6.25 11 1.25"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </Field>

              <Field id="contact-details" label="Details">
                <textarea
                  id="contact-details"
                  className={`${styles.control} ${styles.textarea}`}
                  name="details"
                  rows={4}
                  maxLength={4000}
                  placeholder="The project, the timing, and anything we should know."
                  disabled={submitting}
                  value={form.details}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      details: event.target.value,
                    }))
                  }
                />
              </Field>

              <div className={styles.actions}>
                <Magnetic>
                  <button
                    type="submit"
                    className={styles.submit}
                    disabled={submitting}
                    aria-busy={submitting}
                  >
                    {submitting ? "Sending" : "Submit enquiry"}
                  </button>
                </Magnetic>
                {status === "error" ? (
                  <p className={styles.error} id="contact-error" role="alert">
                    {message}
                  </p>
                ) : null}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
