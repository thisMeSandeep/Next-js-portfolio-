"use client";

import { ReactLenis } from "lenis/react";
import { useEffect, useState } from "react";

/**
 * Lenis drives real window scrolling, so scroll listeners, IntersectionObserver
 * and motion's viewport triggers all keep working as they do natively.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const [smooth, setSmooth] = useState(true);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setSmooth(!query.matches);

    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        smoothWheel: smooth,
        syncTouch: false,
        // Let Lenis own in-page #anchor jumps instead of the browser.
        anchors: { offset: -54 },
      }}
    >
      {children}
    </ReactLenis>
  );
}
