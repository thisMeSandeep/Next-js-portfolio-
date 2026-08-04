import type { Theme } from "@/lib/theme";

export type HeroVideo = {
  src: string;
  /** First-frame stand-in while the video loads. */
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

/** Background video per theme — swapped live by the theme toggle. */
export const heroVideos: Record<Theme, HeroVideo> = {
  light: { src: "/summer.mp4", poster: "/summer.png" },
  dark: { src: "/night.mp4", poster: "/night.png" },
};
