export type ApproachStep = {
  title: string;
  description: string;
};

export const approachSection = {
  index: "03",
  label: "Approach",
  meta: "How I work",
  heading:
    "Four moves, in order. Most of the work is removing things before adding them.",
} as const;

export const approachSteps: ApproachStep[] = [
  {
    title: "Understand the business goal",
    description:
      "Before any UI or schema. What does this product change for the people using it, and how do we know it worked?",
  },
  {
    title: "Design the smallest useful product",
    description:
      "The shortest path between a real user and a real outcome. Everything else is deferred until the core is honest.",
  },
  {
    title: "Build with production architecture",
    description:
      "Type-safe from edge to database. Observability, retries, and migrations as first-class — not bolted on under pressure.",
  },
  {
    title: "Refine until it feels effortless",
    description:
      "The last 20% is where products stop feeling like demos. Latency, copy, motion, edge cases — sanded down until they disappear.",
  },
];
