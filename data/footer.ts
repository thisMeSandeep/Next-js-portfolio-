import { navLinks, type NavLink } from "@/data/site";

export type FooterLink = NavLink & {
  /** Renders an outbound arrow. */
  external?: boolean;
};

export type FooterColumn = {
  title: string;
  links: FooterLink[];
};

/** Kept outside `footer` so the link unions don't widen under `as const`. */
export const footerColumns: FooterColumn[] = [
  { title: "Site", links: navLinks },
  {
    title: "Contact",
    links: [
      { label: "codebucks.agency", href: "https://codebucks.agency" },
      { label: "Start a project", href: "mailto:hello@codebucks.agency" },
    ],
  },
  {
    title: "Social",
    links: [
      { label: "GitHub", href: "https://github.com", external: true },
      { label: "LinkedIn", href: "https://linkedin.com", external: true },
      { label: "X / Twitter", href: "https://x.com", external: true },
    ],
  },
];

export const footer = {
  description:
    "Independent developer building AI-first SaaS products. Available for selected engagements.",
  now: {
    label: "Now",
    lines: ["Q3 2026 · 2 slots", "Remote · India"],
  },
  legal: {
    prefix: "© 2026 · Designed & built with care by",
    updated: "last updated 07 / 26",
  },
} as const;
