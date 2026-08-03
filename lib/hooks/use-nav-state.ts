"use client";

import { useEffect, useState } from "react";

/** True once the page has scrolled past `threshold` pixels. */
export function useScrolled(threshold = 8) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return scrolled;
}

/**
 * True once the element with `id` has scrolled fully above the fixed nav —
 * i.e. the nav is no longer sitting on top of it.
 */
/** `offset` should track the --height-nav token. */
export function usePastSection(id: string, offset = 62) {
  const [past, setPast] = useState(false);

  useEffect(() => {
    const target = document.getElementById(id);
    if (!target) {
      setPast(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setPast(!entry.isIntersecting),
      { rootMargin: `-${offset}px 0px 0px 0px`, threshold: 0 },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [id, offset]);

  return past;
}
