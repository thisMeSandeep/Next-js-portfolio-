import type { Theme } from "@/lib/theme";

export type HeroVideo = {
  src: string;
  poster: string;
};

export const hero = {
  eyebrow: "Full-stack · AI-first engineer",
  /** One array entry per rendered line. */
  headline: ["Modern software,", "built to think,", "shipped end-to-end."],
  lede: "I'm CodeBucks, a full-stack engineer designing and shipping AI-native products from the inference layer to the last interaction.",
  actions: {
    primary: { label: "View selected work", href: "#work" },
    secondary: { label: "Get in touch", href: "#contact" },
  },
  availability: "Available for new work · Q3 2026",
  meta: {
    location: "Hyderabad, IN",
    timeZone: "Asia/Kolkata",
    temperature: "85°F",
  },
  scrollLabel: "Scroll",
} as const;

/**
 * Background video per theme. Only summer.mp4 ships today, so both themes
 * point at it — drop a second file in /public and swap the dark entry.
 */
export const heroVideos: Record<Theme, HeroVideo> = {
  light: { src: "/summer.mp4", poster: "/summer.png" },
  dark: { src: "/summer.mp4", poster: "/summer.png" },
};
