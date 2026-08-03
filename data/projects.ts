export type Project = {
  /** Short name used in the left-hand list. */
  name: string;
  title: string;
  year: string;
  description: string;
  tags: string[];
  status: string;
  image: string;
  href: string;
};

export const selectedWork = {
  index: "01",
  label: "Selected work",
  meta: "2024—2025",
  heading:
    "A focused set of recent AI products and systems, each shipped to real users.",
  action: "View case study",
  /** Time each slide stays on screen before advancing. */
  autoplayMs: 6000,
} as const;

export const projects: Project[] = [
  {
    name: "AI Interior Design Platform",
    title: "AI Interior Design Platform",
    year: "2025",
    description:
      "Room-aware generation and restyling that keeps geometry intact. Users upload a space, pick a direction, and get renders they can actually build from.",
    tags: ["Diffusion", "Inpainting", "Realtime", "Credits"],
    status: "Live",
    image: "/project-images/interior-design-platform.webp",
    href: "#work",
  },
  {
    name: "AI Headshot Generator",
    title: "AI Headshot Generator",
    year: "2025",
    description:
      "Fine-tuned portrait pipeline with identity preservation, queue-backed training, and a review pass that ships only frames worth sending to a client.",
    tags: ["LoRA", "Training", "Queues", "Billing"],
    status: "Live",
    image: "/project-images/headshot-generator.webp",
    href: "#work",
  },
  {
    name: "Automation & Agent Systems",
    title: "Automation & Agent Systems",
    year: "2024",
    description:
      "Long-running agent workflows with durable state, retries, and human checkpoints — internal operations that used to take a team a day now run unattended.",
    tags: ["Agents", "Workflows", "Tooling", "Observability"],
    status: "Internal",
    image: "/project-images/automation-agent-systems.webp",
    href: "#work",
  },
  {
    name: "Document Intelligence",
    title: "Document Intelligence",
    year: "2024",
    description:
      "Extraction, classification, and review tooling that turns dense unstructured documents into structured, queryable records.",
    tags: ["NLP", "Extraction", "Review UX", "Pipelines"],
    status: "Live",
    image: "/project-images/document-intelligence.webp",
    href: "#work",
  },
  {
    name: "Data Labeling Platform",
    title: "Data Labeling Platform",
    year: "2023",
    description:
      "Multi-annotator labeling with consensus scoring, keyboard-first review, and exports that drop straight into a training run.",
    tags: ["Annotation", "Consensus", "Exports", "Realtime"],
    status: "Archived",
    image: "/project-images/data-labeling-platform.webp",
    href: "#work",
  },
];
