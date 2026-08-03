"use client";

import { ArrowUpRight, BookOpen, X } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useState } from "react";

import { currentlyLearning } from "@/data/currently-learning";
import { cn } from "@/lib/utils";

const transition = { duration: 0.32, ease: [0.22, 1, 0.36, 1] as const };

/** Row dot + bar segment fade out down the list, as in the design. */
const rank = ["opacity-100", "opacity-70", "opacity-50", "opacity-35"];

export function CurrentlyLearning({ className }: { className?: string }) {
  const [expanded, setExpanded] = useState(true);
  const { label, period, total, tracks, updated, action } = currentlyLearning;

  return (
    <motion.div
      layout
      transition={transition}
      className={cn(
        "hero-panel w-fit overflow-hidden rounded-xl text-hero-ink",
        className,
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        {expanded ? (
          <motion.div
            key="expanded"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="w-[288px] p-5"
          >
            <header className="flex items-center gap-2">
              <BookOpen size={15} className="text-hero-ink-muted" />
              <h2 className="text-[0.75rem] font-semibold tracking-[0.08em] uppercase">
                {label}
                <span className="text-hero-ink-faint"> · {period}</span>
              </h2>
              <button
                type="button"
                onClick={() => setExpanded(false)}
                aria-label="Collapse"
                className="ml-auto -mr-1 grid size-6 place-items-center rounded-sm text-hero-ink-faint transition-colors hover:text-hero-ink"
              >
                <X size={14} />
              </button>
            </header>

            <hr className="my-4 border-white/15" />

            <div className="flex items-baseline gap-2">
              <span className="text-[2rem] leading-none font-medium tracking-tight">
                {total.value}
              </span>
              <span className="text-[0.8125rem] text-hero-ink-faint">
                {total.unit}
              </span>
            </div>

            <div className="mt-4 flex h-[5px] gap-[3px]" aria-hidden>
              {tracks.map((track, i) => (
                <span
                  key={track.name}
                  style={{ width: `${track.share}%` }}
                  className={cn("rounded-xs bg-white", rank[i])}
                />
              ))}
            </div>

            <ul className="mt-4 space-y-[11px]">
              {tracks.map((track, i) => (
                <li key={track.name} className="flex items-center gap-2">
                  <span
                    className={cn("size-[5px] rounded-pill bg-white", rank[i])}
                    aria-hidden
                  />
                  <span className="text-[0.9375rem] leading-none">
                    {track.name}
                  </span>
                  <span className="font-mono text-mono-xs text-hero-ink-faint">
                    {track.field}
                  </span>
                  <span className="ml-auto font-mono text-[0.8125rem] text-hero-ink-muted">
                    {track.value}
                  </span>
                </li>
              ))}
            </ul>

            <hr className="mt-5 mb-3 border-white/15" />

            <footer className="flex items-center justify-between">
              <span className="font-mono text-mono-sm text-hero-ink-faint">
                {updated}
              </span>
              <Link
                href={action.href}
                className="flex items-center gap-1 text-[0.875rem] text-hero-ink-muted transition-colors hover:text-hero-ink"
              >
                {action.label}
                <ArrowUpRight size={13} />
              </Link>
            </footer>
          </motion.div>
        ) : (
          <motion.button
            key="collapsed"
            type="button"
            onClick={() => setExpanded(true)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="flex items-center gap-2 py-2.5 pr-4 pl-3.5"
          >
            <BookOpen size={15} className="text-hero-ink-muted" />
            <span className="text-[0.75rem] font-semibold tracking-[0.08em] uppercase">
              {label}
            </span>
            <span className="font-mono text-[0.8125rem] text-hero-ink-faint">
              {total.value}
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
