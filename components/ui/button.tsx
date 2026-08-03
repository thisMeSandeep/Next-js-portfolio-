import Link from "next/link";

import { cn } from "@/lib/utils";

export type ButtonVariant =
  | "accent" // solid orange — primary CTA
  | "outline" // white with a hairline — secondary CTA on light sections
  | "glass" // frosted outline over the hero video
  | "dark" // translucent black pill — nav CTA over the hero
  | "light"; // solid white pill — nav CTA past the hero

export type ButtonSize = "sm" | "md";

const base =
  "inline-flex items-center justify-center gap-2 font-medium whitespace-nowrap transition-[background-color,border-color,color,box-shadow,transform] duration-[var(--duration-base)] ease-out-soft active:scale-[0.98]";

const variants: Record<ButtonVariant, string> = {
  accent:
    "rounded-md bg-accent text-accent-ink shadow-sm hover:bg-accent-hover",
  outline:
    "rounded-md border border-border-strong bg-surface text-ink hover:border-ink-faint hover:bg-canvas",
  glass:
    "rounded-md border border-white/35 bg-white/8 text-hero-ink backdrop-blur-md hover:bg-white/16 hover:border-white/50",
  dark: "rounded-pill border border-white/30 bg-button-dark text-hero-ink backdrop-blur-md hover:bg-button-dark-hover hover:border-white/45",
  light:
    "rounded-pill border border-border bg-button-light text-ink shadow-sm hover:bg-button-light-hover",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-caption",
  md: "h-11 px-5 text-[0.9375rem]",
};

type BaseProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
};

type ButtonProps = BaseProps &
  Omit<React.ComponentPropsWithoutRef<"button">, keyof BaseProps> & {
    href?: undefined;
  };

type AnchorProps = BaseProps &
  Omit<React.ComponentPropsWithoutRef<typeof Link>, keyof BaseProps> & {
    href: string;
  };

export function Button(props: ButtonProps | AnchorProps) {
  const { variant = "accent", size = "md", className, children } = props;
  const classes = cn(base, variants[variant], sizes[size], className);

  if (props.href !== undefined) {
    const { variant: _v, size: _s, className: _c, ...rest } = props;
    return (
      <Link {...rest} className={classes}>
        {children}
      </Link>
    );
  }

  const { variant: _v, size: _s, className: _c, href: _h, ...rest } = props;
  return (
    <button {...rest} className={classes}>
      {children}
    </button>
  );
}
