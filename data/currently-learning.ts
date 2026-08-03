export type LearningTrack = {
  name: string;
  /** Small mono label after the name — the "Anthropic" slot in the design. */
  field: string;
  /** Right-aligned value. */
  value: string;
  /** Share of the total, drives the segmented bar. */
  share: number;
};

export const currentlyLearning = {
  label: "Currently learning",
  period: "Q3 2026",
  total: { value: "42h", unit: "this quarter" },
  tracks: [
    { name: "Rust", field: "Systems", value: "18h", share: 43 },
    { name: "CUDA / Triton", field: "Inference", value: "11h", share: 26 },
    { name: "Postgres", field: "Internals", value: "8h", share: 19 },
    { name: "Motion", field: "Craft", value: "5h", share: 12 },
  ] satisfies LearningTrack[],
  updated: "Updated 9h ago",
  action: { label: "See roadmap", href: "#about" },
} as const;
