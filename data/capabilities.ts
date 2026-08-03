import type { CapabilityIconName } from "@/components/sections/capabilities/capability-icons";

export type Capability = {
  icon: CapabilityIconName;
  title: string;
  description: string;
  /** Rendered in two columns, filled top-to-bottom. */
  tools: string[];
};

export const capabilitiesSection = {
  index: "02",
  label: "Capabilities",
  meta: "What I do",
  heading:
    "Three practices that compound engineering, AI systems, and interface design.",
} as const;

export const capabilities: Capability[] = [
  {
    icon: "layers",
    title: "Product engineering",
    description:
      "End-to-end SaaS systems built for actual production load. Type-safe APIs, predictable data layers, and a frontend that survives real users without ceremony.",
    tools: [
      "Next.js",
      "Postgres",
      "Stripe",
      "Hono / tRPC",
      "Drizzle",
      "Edge / Workers",
    ],
  },
  {
    icon: "pulse",
    title: "AI workflow systems",
    description:
      "Image, text, and agent pipelines that respect latency, cost, and failure modes. The hard parts — queues, retries, observability — built in from day one.",
    tools: [
      "OpenAI",
      "Vercel AI SDK",
      "Queues",
      "Replicate",
      "Inngest",
      "Vector DBs",
    ],
  },
  {
    icon: "frames",
    title: "Interface design",
    description:
      "Calm, opinionated product UI with restraint. Typography, hierarchy, and motion treated as engineering disciplines — not decoration applied at the end.",
    tools: [
      "Design systems",
      "Radix / shadcn",
      "Figma",
      "Tailwind",
      "Framer Motion",
      "Prototyping",
    ],
  },
];
