"use client";

import { useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { instantScrollTo } from "./scroll-home";

/** Section links on the homepage. Hash-only changes never reach this reset. */
const HOME_SECTION_HASHES = new Set([
  "#work",
  "#services",
  "#studio",
  "#about",
  "#scoped-enquiry",
  "#contact",
]);

function isServicePath(pathname: string) {
  return pathname === "/services" || pathname.startsWith("/services/");
}

/**
 * Service routes always open at the top, including slug-to-slug changes and
 * a hash left over from the previous URL. Homepage section hashes, including
 * #about (owned by HashScroll), are left in place.
 */
function shouldReset(pathname: string, hash: string) {
  if (isServicePath(pathname)) return true;
  if (pathname === "/" && HOME_SECTION_HASHES.has(hash)) return false;
  return true;
}

export function ScrollToTop() {
  const pathname = usePathname();
  const previousPath = useRef<string | null>(null);

  useLayoutEffect(() => {
    const from = previousPath.current;
    previousPath.current = pathname;

    const pathnameChanged = from !== null && from !== pathname;
    // The layout stays mounted, so the first effect is the initial document
    // load. Still reset a service route then: Next can restore a stale
    // scroll position into the reused page. Other first loads keep their
    // hash and browser position.
    const serviceEntry = from === null && isServicePath(pathname);
    if (!pathnameChanged && !serviceEntry) return;

    if (!shouldReset(pathname, window.location.hash)) return;

    const jump = () => {
      if (window.location.pathname !== pathname) return;
      if (!shouldReset(window.location.pathname, window.location.hash)) return;
      instantScrollTo(0);
    };

    jump();
    let secondFrame = 0;
    const firstFrame = window.requestAnimationFrame(() => {
      jump();
      secondFrame = window.requestAnimationFrame(jump);
    });
    const retries = [50, 150, 400].map((delay) =>
      window.setTimeout(jump, delay),
    );

    return () => {
      window.cancelAnimationFrame(firstFrame);
      if (secondFrame) window.cancelAnimationFrame(secondFrame);
      retries.forEach((id) => window.clearTimeout(id));
    };
  }, [pathname]);

  return null;
}
