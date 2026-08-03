"use client";

import { ArrowDown, CloudRain } from "@phosphor-icons/react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { hero } from "@/data/hero";

function useLocalTime(timeZone: string) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const format = () =>
      setTime(
        new Intl.DateTimeFormat("en-US", {
          timeZone,
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        }).format(new Date()),
      );

    format();
    const id = window.setInterval(format, 20_000);
    return () => window.clearInterval(id);
  }, [timeZone]);

  return time;
}

export function HeroMetaBar() {
  const { availability, meta, scrollLabel, actions } = hero;
  const time = useLocalTime(meta.timeZone);

  return (
    <div className="mx-auto flex w-full max-w-[1560px] items-center justify-between gap-4 px-6 pb-7 md:px-14">
      <span className="inline-flex items-center gap-2 rounded-pill border border-white/25 bg-black/35 py-2 pr-4 pl-3.5 backdrop-blur-md">
        <span className="size-[6px] rounded-pill bg-success" aria-hidden />
        <span className="font-mono text-mono-sm text-hero-ink-muted">
          {availability}
        </span>
      </span>

      <div className="flex items-center gap-4">
        <Link
          href={actions.primary.href}
          className="group flex items-center gap-2 text-hero-ink-muted transition-colors hover:text-hero-ink"
        >
          <ArrowDown
            size={13}
            className="transition-transform duration-[var(--duration-base)] group-hover:translate-y-0.5"
          />
          <span className="font-mono text-mono-sm tracking-[0.14em] uppercase">
            {scrollLabel}
          </span>
        </Link>

        <span className="hidden h-px w-14 bg-white/35 sm:block" aria-hidden />

        <div className="hidden items-center gap-2 font-mono text-mono-sm text-hero-ink-faint sm:flex">
          <span className="tracking-[0.06em] uppercase">{meta.location}</span>
          <span aria-hidden>·</span>
          <span className="tabular-nums">{time ?? "—:—"}</span>
          <span aria-hidden>·</span>
          <CloudRain size={14} />
          <span>{meta.temperature}</span>
        </div>
      </div>
    </div>
  );
}
