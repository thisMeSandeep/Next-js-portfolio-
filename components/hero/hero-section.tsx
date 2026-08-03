import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";

import { CurrentlyLearning } from "@/components/hero/currently-learning";
import { HeroBackground } from "@/components/hero/hero-background";
import { HeroMetaBar } from "@/components/hero/hero-meta-bar";
import { ThemeToggle } from "@/components/hero/theme-toggle";
import { Button } from "@/components/ui/button";
import { hero } from "@/data/hero";

export function HeroSection() {
  const { eyebrow, headline, lede, actions } = hero;

  return (
    <section
      id="hero"
      className="relative h-svh min-h-[620px] w-full overflow-hidden"
    >
      <HeroBackground />

      <div className="relative flex h-full flex-col pt-[var(--height-nav)]">
        <div className="flex flex-1 items-center">
          <div className="mx-auto w-full max-w-[1560px] px-6 md:px-14">
            <p className="font-mono text-mono-xs tracking-[0.16em] uppercase text-hero-ink-muted">
              {eyebrow}
            </p>

            <h1 className="mt-7 max-w-[15ch] text-[2.75rem] leading-[1.06] font-medium tracking-[-0.03em] text-hero-ink sm:text-[3.5rem] lg:text-display">
              {headline.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h1>

            <p className="mt-8 max-w-[34rem] text-body-lg text-hero-ink-muted">
              {lede}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Button href={actions.primary.href} variant="accent">
                {actions.primary.label}
                <ArrowUpRight size={16} weight="bold" />
              </Button>
              <Button href={actions.secondary.href} variant="glass">
                {actions.secondary.label}
              </Button>
            </div>
          </div>
        </div>

        <HeroMetaBar />
      </div>

      <ThemeToggle className="absolute top-[22%] right-4 z-20 md:right-8" />

      <CurrentlyLearning className="absolute right-6 bottom-[13%] z-20 hidden lg:block xl:right-14" />
    </section>
  );
}
