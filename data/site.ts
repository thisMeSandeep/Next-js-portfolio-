export type NavLink = {
  label: string;
  href: string;
};

export const site = {
  name: "CodeBucks",
  tagline: "Full-stack · AI-first engineer",
} as const;

export const navLinks: NavLink[] = [
  { label: "Work", href: "#work" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Approach", href: "#approach" },
  { label: "Stack", href: "#stack" },
  { label: "Experience", href: "#experience" },
  { label: "Writing", href: "/blog" },
  { label: "About", href: "#about" },
];

export const navCta = {
  label: "Let's talk",
  href: "#contact",
} as const;
