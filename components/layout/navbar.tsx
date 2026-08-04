"use client";

import { List, X } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

import { SectionLink, useSectionHref } from "@/components/layout/section-link";
import { Button } from "@/components/ui/button";
import { navCta, navLinks, site } from "@/data/site";
import { useScrolled, usePastSection } from "@/lib/hooks/use-nav-state";
import { cn } from "@/lib/utils";

type NavbarProps = {
  heroId?: string;
  /** Pages without a hero (e.g. /blog) render the solid nav from first paint. */
  hasHero?: boolean;
};

export function Navbar({ heroId = "hero", hasHero = true }: NavbarProps) {
  const scrolled = useScrolled();
  const pastHero = usePastSection(heroId);
  const [menuOpen, setMenuOpen] = useState(false);
  const ctaHref = useSectionHref(navCta.href);

  // A resize past the md breakpoint should not leave the sheet stranded open.
  useEffect(() => {
    if (!menuOpen) return;
    const mq = window.matchMedia("(min-width: 768px)");
    const close = () => setMenuOpen(false);
    mq.addEventListener("change", close);
    return () => mq.removeEventListener("change", close);
  }, [menuOpen]);

  const onHero = hasHero && !pastHero;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,border-color,box-shadow] duration-[var(--duration-base)] ease-out-soft",
        scrolled
          ? "glass-panel border-x-0 border-t-0"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-[var(--height-nav)] w-full max-w-[1560px] items-center justify-between px-6 md:px-14">
        <SectionLink
          href="#hero"
          className={cn(
            "flex items-center gap-2 text-[1rem] font-semibold tracking-tight transition-colors duration-[var(--duration-base)]",
            onHero ? "text-hero-ink" : "text-ink",
          )}
        >
          {site.name}
          <span className="size-[6px] rounded-pill bg-accent" aria-hidden />
        </SectionLink>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <SectionLink
              key={link.href}
              href={link.href}
              className={cn(
                "text-[0.875rem] transition-colors duration-[var(--duration-base)]",
                onHero
                  ? "text-hero-ink-muted hover:text-hero-ink"
                  : "text-ink-muted hover:text-ink",
              )}
            >
              {link.label}
            </SectionLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            href={ctaHref}
            variant={onHero ? "dark" : "light"}
            size="sm"
            className="px-5"
          >
            <span
              className="size-[6px] rounded-pill bg-success"
              aria-hidden
            />
            {navCta.label}
          </Button>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className={cn(
              "grid size-9 place-items-center rounded-pill border transition-colors duration-[var(--duration-base)] md:hidden",
              onHero
                ? "border-white/30 bg-button-dark text-hero-ink"
                : "border-border bg-button-light text-ink",
            )}
          >
            {menuOpen ? <X size={16} /> : <List size={16} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel overflow-hidden border-x-0 border-t md:hidden"
          >
            <ul className="flex flex-col px-6 py-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <SectionLink
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="block border-b border-border-faint py-3 text-[0.9375rem] text-ink last:border-b-0"
                  >
                    {link.label}
                  </SectionLink>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
