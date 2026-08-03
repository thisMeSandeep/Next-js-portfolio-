"use client";

import { motion } from "motion/react";

export type CapabilityIconName = "layers" | "pulse" | "frames";

const loop = { repeat: Infinity, ease: "easeInOut" as const };

/** Three stacked isometric planes that breathe apart and settle back. */
function LayersIcon() {
  const plane = "M24 3 L45 15 L24 27 L3 15 Z";

  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden className="size-12">
      {[
        { y: 0, opacity: 1, drift: -2.5 },
        { y: 9, opacity: 0.7, drift: 0 },
        { y: 18, opacity: 0.45, drift: 2.5 },
      ].map((layer, index) => (
        <motion.path
          key={index}
          d={plane}
          stroke="currentColor"
          strokeWidth={1.25}
          strokeLinejoin="round"
          opacity={layer.opacity}
          initial={{ y: layer.y }}
          animate={{ y: [layer.y, layer.y + layer.drift, layer.y] }}
          transition={{ ...loop, duration: 3.2, delay: index * 0.12 }}
        />
      ))}
    </svg>
  );
}

/** A steady core with rings pulsing outward — inference firing on a loop. */
function PulseIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden className="size-12">
      {[0, 1.4].map((delay, index) => (
        <motion.circle
          key={index}
          cx="24"
          cy="24"
          stroke="currentColor"
          strokeWidth={1.25}
          initial={{ r: 11, opacity: 0 }}
          animate={{ r: [11, 22], opacity: [0.5, 0] }}
          transition={{ repeat: Infinity, duration: 2.8, ease: "easeOut", delay }}
        />
      ))}
      <circle
        cx="24"
        cy="24"
        r="11"
        stroke="currentColor"
        strokeWidth={1.25}
        opacity={0.75}
      />
      <motion.circle
        cx="24"
        cy="24"
        fill="currentColor"
        initial={{ r: 4.5 }}
        animate={{ r: [4.5, 5.4, 4.5] }}
        transition={{ ...loop, duration: 2.8 }}
      />
    </svg>
  );
}

/** Nested frames lighting up inward — hierarchy resolving into a layout. */
function FramesIcon() {
  const frames = [
    { x: 2, size: 44, radius: 13, opacity: 0.9 },
    { x: 9, size: 30, radius: 9, opacity: 0.55 },
    { x: 16, size: 16, radius: 5, opacity: 0.4 },
  ];

  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden className="size-12">
      {frames.map((frame, index) => (
        <motion.rect
          key={index}
          x={frame.x}
          y={frame.x}
          width={frame.size}
          height={frame.size}
          rx={frame.radius}
          stroke="currentColor"
          strokeWidth={1.25}
          animate={{
            opacity: [frame.opacity, Math.min(frame.opacity + 0.35, 1), frame.opacity],
          }}
          transition={{ ...loop, duration: 2.6, delay: index * 0.34 }}
        />
      ))}
    </svg>
  );
}

export const capabilityIcons: Record<CapabilityIconName, () => React.ReactElement> = {
  layers: LayersIcon,
  pulse: PulseIcon,
  frames: FramesIcon,
};
