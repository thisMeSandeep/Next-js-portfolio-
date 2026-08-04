export type AboutFact = {
  label: string;
  value: string;
};

export const aboutSection = {
  index: "06",
  label: "About",
  meta: "Who",
  heading:
    "I'm a developer who cares about both the system and the surface: the architecture users never see, and the interface they feel every second.",
} as const;

export const aboutFacts: AboutFact[] = [
  { label: "Based", value: "India · GMT +5:30" },
  { label: "Practice", value: "AI-first SaaS products" },
  { label: "Years shipping", value: "6+" },
  { label: "Availability", value: "Selected product builds" },
  { label: "Engagements", value: "Fractional · Build · Advisory" },
];
