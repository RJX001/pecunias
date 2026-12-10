"use client";

import { useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { instantScrollTo } from "./scroll-home";

export function ScrollToTop() {
  const pathname = usePathname();
  const first = useRef(true);

  useLayoutEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }

    if (window.location.hash) return;

    const jump = () => {
      if (!window.location.hash) instantScrollTo(0);
    };

    jump();
    const retries = [0, 50, 150].map((delay) => window.setTimeout(jump, delay));
    return () => {
      retries.forEach((id) => window.clearTimeout(id));
    };
  }, [pathname]);

  return null;
}
