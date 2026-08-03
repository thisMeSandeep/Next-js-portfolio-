export type StackItem = {
  name: string;
  /** Right-aligned role label. */
  tag: string;
};

export type StackGroup = {
  label: string;
  items: StackItem[];
};

export const stackSection = {
  index: "04",
  label: "Stack",
  meta: "Tools / 2026",
  heading: "A small, durable toolchain I trust to take an idea all the way to production.",
  aside: {
    title: "A boring stack, on purpose.",
    description:
      "Stable defaults, opinionated where it matters, and replaceable where it doesn't. The result is a product that ships faster the second time and the tenth time.",
  },
  file: {
    directory: "~/codebucks",
    name: "stack.config.ts",
    status: "saved",
  },
} as const;

export const stackGroups: StackGroup[] = [
  {
    label: "Application",
    items: [
      { name: "Next.js", tag: "Framework" },
      { name: "TypeScript", tag: "Language" },
      { name: "React 19", tag: "UI" },
      { name: "Tailwind CSS", tag: "Styling" },
      { name: "Radix / shadcn", tag: "Primitives" },
    ],
  },
  {
    label: "Server & data",
    items: [
      { name: "Node.js / Hono", tag: "Runtime" },
      { name: "Postgres", tag: "Database" },
      { name: "Drizzle ORM", tag: "Data" },
      { name: "Cloudflare", tag: "Edge" },
      { name: "Vercel", tag: "Deploy" },
    ],
  },
  {
    label: "AI & workflows",
    items: [
      { name: "Vercel AI SDK", tag: "Orchestration" },
      { name: "OpenAI / Anthropic", tag: "Models" },
      { name: "Replicate", tag: "Image" },
      { name: "Inngest", tag: "Workflows" },
    ],
  },
  {
    label: "Infra",
    items: [
      { name: "Docker", tag: "Runtime" },
      { name: "Resend", tag: "Email" },
      { name: "Stripe", tag: "Payments" },
      { name: "PostHog / Sentry", tag: "Observability" },
    ],
  },
];
