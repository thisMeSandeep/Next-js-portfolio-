"use client";

import { Moon, Sun } from "@phosphor-icons/react";
import { motion } from "motion/react";

import { useTheme } from "@/components/theme/theme-provider";
import { THEMES, type Theme } from "@/lib/theme";
import { cn } from "@/lib/utils";

const icons: Record<Theme, typeof Sun> = {
  light: Sun,
  dark: Moon,
};

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();

  return (
    <div
      role="radiogroup"
      aria-label="Color theme"
      className={cn(
        "flex flex-col gap-1.5 rounded-pill border border-white/15 bg-black/55 p-[3px] backdrop-blur-md",
        className,
      )}
    >
      {THEMES.map((value) => {
        const Icon = icons[value];
        const active = theme === value;

        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={`${value} theme`}
            onClick={() => setTheme(value)}
            className="relative grid size-8 place-items-center rounded-pill"
          >
            {active && (
              <motion.span
                layoutId="theme-toggle-knob"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
                className="absolute inset-0 rounded-pill bg-white"
                aria-hidden
              />
            )}
            <Icon
              size={15}
              weight={active ? "bold" : "regular"}
              className={cn(
                "relative transition-colors duration-[var(--duration-fast)]",
                active ? "text-[#1b1b17]" : "text-white/60",
              )}
            />
          </button>
        );
      })}
    </div>
  );
}
