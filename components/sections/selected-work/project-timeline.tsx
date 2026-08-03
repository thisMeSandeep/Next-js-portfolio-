"use client";

import { motion, useTransform, type MotionValue } from "motion/react";

import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

type ProjectTimelineProps = {
  projects: Project[];
  activeIndex: number;
  progress: MotionValue<number>;
  onSelect: (index: number) => void;
};

/** Dots sit at the centre of their equal share of the rail. */
const dotAt = (index: number, count: number) => (index + 0.5) / count;

export function ProjectTimeline({
  projects,
  activeIndex,
  progress,
  onSelect,
}: ProjectTimelineProps) {
  const count = projects.length;

  // The fill travels from the previous dot to the active one as the timer runs.
  const fill = useTransform(progress, (value) => {
    const from = activeIndex === 0 ? 0 : dotAt(activeIndex - 1, count);
    const to = dotAt(activeIndex, count);
    return from + value * (to - from);
  });

  return (
    <div className="relative h-full w-px bg-border">
      <motion.div
        style={{ scaleY: fill }}
        className="absolute inset-0 origin-top bg-ink"
        aria-hidden
      />

      {projects.map((project, index) => {
        const active = index === activeIndex;

        return (
          <button
            key={project.name}
            type="button"
            onClick={() => onSelect(index)}
            aria-label={`${project.name}, ${project.year}`}
            style={{ top: `${dotAt(index, count) * 100}%` }}
            className="absolute left-[-4px] flex -translate-y-1/2 items-center gap-[7px] whitespace-nowrap"
          >
            <span
              className={cn(
                "rounded-pill transition-colors duration-[var(--duration-base)]",
                active ? "size-[9px] bg-ink" : "size-[7px] bg-border-strong",
              )}
              aria-hidden
            />
            <span
              className={cn(
                "font-mono text-mono-xs tracking-[0.06em]",
                active ? "text-ink-muted" : "text-ink-faint/55",
              )}
            >
              {project.year}
            </span>
          </button>
        );
      })}
    </div>
  );
}
