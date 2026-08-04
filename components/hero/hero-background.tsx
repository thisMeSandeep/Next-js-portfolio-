"use client";

import { useTheme } from "@/components/theme/theme-provider";
import { heroVideos } from "@/data/hero";
import { cn } from "@/lib/utils";

export function HeroBackground() {
  const { theme } = useTheme();
  const video = heroVideos[theme];
  const isDark = theme === "dark";

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#0b1020]">
      <video
        key={video.src}
        poster={video.poster}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden
        className={cn(
          "size-full object-cover transition-[filter] duration-[var(--duration-slow)] ease-out-soft",
          // night.mp4 is already dark footage — only take the edge off the highlights.
          isDark && "brightness-[0.9]",
        )}
      >
        <source src={video.src} type="video/mp4" />
      </video>

      {/* Scrims — keep nav, headline and meta bar legible over any frame. */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/55"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/10 to-transparent"
      />
      {isDark && <div aria-hidden className="absolute inset-0 bg-black/10" />}
    </div>
  );
}
