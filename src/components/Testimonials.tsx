"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type FocusEvent,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { isPublicFeedbackSummary, testimonials } from "@/data/testimonials";
import styles from "./Testimonials.module.css";

const ADVANCE_MS = 8000;

function subscribeToReducedMotion(onChange: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function reducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function initials(name: string) {
  return name
    .replace(/^Mr\s+/, "")
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase())
    .join("")
    .slice(0, 3);
}

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [hoverPaused, setHoverPaused] = useState(false);
  const reduceMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    reducedMotionSnapshot,
    () => false,
  );
  const start = useRef<{
    x: number;
    y: number;
    pointerId: number;
    locked: boolean;
  } | null>(null);
  const reviews = testimonials.filter(isPublicFeedbackSummary);

  const count = reviews.length;
  const playing = !reduceMotion && !userPaused && !hoverPaused && count > 1;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setIndex((current) => current + 1);
    }, ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [playing, index]);

  if (count === 0) {
    return null;
  }

  const activeIndex = ((index % count) + count) % count;
  const active = reviews[activeIndex];

  function move(delta: number) {
    setIndex((current) => current + delta);
  }

  function onControlKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    move(event.key === "ArrowRight" ? 1 : -1);
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return;
    if ((event.target as Element).closest("a, button")) return;
    start.current = {
      x: event.clientX,
      y: event.clientY,
      pointerId: event.pointerId,
      locked: false,
    };
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const drag = start.current;
    if (!drag || drag.pointerId !== event.pointerId || drag.locked) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
    if (Math.abs(dx) > Math.abs(dy)) {
      drag.locked = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      return;
    }
    start.current = null;
  }

  function onPointerUp(event: PointerEvent<HTMLDivElement>) {
    const drag = start.current;
    start.current = null;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy)) return;
    move(dx < 0 ? 1 : -1);
  }

  function onBlurCapture(event: FocusEvent<HTMLElement>) {
    const next = event.relatedTarget;
    if (next instanceof Node && event.currentTarget.contains(next)) return;
    setHoverPaused(false);
  }

  const showPlay = reduceMotion || userPaused;

  return (
    <section
      className={styles.section}
      aria-labelledby="client-feedback-heading"
      onMouseEnter={() => setHoverPaused(true)}
      onMouseLeave={() => setHoverPaused(false)}
      onFocusCapture={() => setHoverPaused(true)}
      onBlurCapture={onBlurCapture}
    >
      <h3 id="client-feedback-heading" className={styles.heading}>
        What clients say
      </h3>
      <p className={styles.label}>Client feedback, summarised</p>
      <div
        className={styles.deck}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          start.current = null;
        }}
      >
        {[2, 1, 0].map((depth) => {
          const review = reviews[(activeIndex + depth) % count];
          const front = depth === 0;
          return (
            <figure
              key={front ? `front-${activeIndex}` : `back-${depth}`}
              className={styles.card}
              data-depth={depth}
              inert={front ? undefined : true}
              aria-hidden={front ? undefined : true}
            >
              <p className={styles.summary}>{review.summary}</p>
              <figcaption>
                <span className={styles.avatar} aria-hidden="true">
                  {initials(review.name)}
                </span>
                <div>
                  <strong className={styles.name}>{review.name}</strong>
                  <span className={styles.business}>{review.business}</span>
                </div>
              </figcaption>
            </figure>
          );
        })}
      </div>
      <div className={styles.controls}>
        <button
          type="button"
          onClick={() => move(-1)}
          onKeyDown={onControlKeyDown}
        >
          Previous
        </button>
        <span className={styles.counter} role="status" aria-atomic="true">
          {activeIndex + 1} / {count}
          <span className={styles.srOnly}>
            {`. ${active.name}, ${active.business}. ${active.summary}`}
          </span>
        </span>
        <button
          type="button"
          onClick={() => move(1)}
          onKeyDown={onControlKeyDown}
        >
          Next
        </button>
        <button
          type="button"
          onClick={() => {
            if (reduceMotion) return;
            setUserPaused((current) => !current);
          }}
          disabled={reduceMotion}
          aria-pressed={showPlay}
        >
          {showPlay ? "Play" : "Pause"}
        </button>
      </div>
      <p className={styles.hint}>Swipe the card, or use the controls.</p>
    </section>
  );
}
