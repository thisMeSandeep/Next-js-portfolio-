"use client";

import { ArrowLeft, ArrowRight } from "@phosphor-icons/react";
import { motion, type MotionValue } from "motion/react";

import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

type ProjectListProps = {
  projects: Project[];
  activeIndex: number;
  progress: MotionValue<number>;
  onSelect: (index: number) => void;
  onPrevious: () => void;
  onNext: () => void;
};

export function ProjectList({
  projects,
  activeIndex,
  progress,
  onSelect,
  onPrevious,
  onNext,
}: ProjectListProps) {
  return (
    <div className="flex h-full flex-col">
      <ul>
        {projects.map((project, index) => {
          const active = index === activeIndex;
          const number = String(index + 1).padStart(2, "0");

          return (
            <li key={project.name}>
              <button
                type="button"
                onClick={() => onSelect(index)}
                aria-current={active}
                className="group flex w-full items-center gap-3 py-[11px] text-left"
              >
                <span className="relative grid size-[26px] shrink-0 place-items-center">
                  {active && (
                    <svg
                      viewBox="0 0 26 26"
                      className="absolute inset-0 -rotate-90"
                      aria-hidden
                    >
                      <circle
                        cx="13"
                        cy="13"
                        r="12"
                        fill="none"
                        stroke="var(--color-border)"
                        strokeWidth="1.5"
                      />
                      <motion.circle
                        cx="13"
                        cy="13"
                        r="12"
                        fill="none"
                        stroke="var(--color-ink)"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        style={{ pathLength: progress }}
                      />
                    </svg>
                  )}
                  <span
                    className={cn(
                      "font-mono text-mono-sm tracking-[0.06em]",
                      active ? "text-ink" : "text-ink-faint/60",
                    )}
                  >
                    {number}
                  </span>
                </span>

                <span
                  className={cn(
                    "text-[0.9375rem] transition-colors duration-[var(--duration-fast)]",
                    active
                      ? "font-medium text-ink"
                      : "text-ink-muted group-hover:text-ink",
                  )}
                >
                  {project.name}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="mt-10 border-t border-border-faint pt-6 lg:mt-auto">
        <div className="flex items-center gap-3">
          <SliderButton label="Previous project" onClick={onPrevious}>
            <ArrowLeft size={16} />
          </SliderButton>
          <SliderButton label="Next project" onClick={onNext}>
            <ArrowRight size={16} />
          </SliderButton>
        </div>
      </div>
    </div>
  );
}

function SliderButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="grid size-10 place-items-center rounded-pill border border-border bg-surface text-ink-secondary transition-colors duration-[var(--duration-base)] hover:border-border-strong hover:text-ink"
    >
      {children}
    </button>
  );
}
