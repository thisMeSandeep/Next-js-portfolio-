"use client";

import {
  animate,
  useMotionValue,
  useReducedMotion,
  type AnimationPlaybackControls,
} from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

type Options = {
  count: number;
  durationMs: number;
  /** Hovering the slider holds the timer without restarting it. */
  paused?: boolean;
};

/**
 * Auto-advancing index plus a 0→1 motion value for the current slide, so the
 * circle and timeline can render the timer without re-rendering on every frame.
 */
export function useSliderTimer({ count, durationMs, paused = false }: Options) {
  const [index, setIndex] = useState(0);
  const progress = useMotionValue(0);
  const reducedMotion = useReducedMotion();

  const controls = useRef<AnimationPlaybackControls | null>(null);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  const goTo = useCallback(
    (next: number) => setIndex(((next % count) + count) % count),
    [count],
  );
  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const previous = useCallback(() => goTo(index - 1), [goTo, index]);

  // Restart the timer whenever the slide changes.
  useEffect(() => {
    // With reduced motion there is no sweep, so show the timer as complete.
    progress.set(reducedMotion ? 1 : 0);
    if (reducedMotion) return;

    const playback = animate(progress, 1, {
      duration: durationMs / 1000,
      ease: "linear",
      onComplete: () => setIndex((current) => (current + 1) % count),
    });
    controls.current = playback;
    if (pausedRef.current) playback.pause();

    return () => {
      playback.stop();
      controls.current = null;
    };
  }, [count, durationMs, index, progress, reducedMotion]);

  // Pause/resume in place — no restart.
  useEffect(() => {
    const playback = controls.current;
    if (!playback) return;
    if (paused) playback.pause();
    else playback.play();
  }, [paused]);

  return { index, progress, goTo, next, previous };
}
