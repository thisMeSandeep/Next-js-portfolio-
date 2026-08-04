export type Role = {
  company: string;
  title: string;
  /** Mono date range, e.g. "May 2025 — Dec 2025". */
  period: string;
  /** Marks the ongoing role — renders the live status dot. */
  current?: boolean;
  highlights: string[];
};

export const experienceSection = {
  index: "05",
  label: "Experience",
  meta: "2024 — Present",
  heading: "Where I've worked.",
} as const;

export const roles: Role[] = [
  {
    company: "Aganitha",
    title: "Full Stack Developer",
    period: "Feb 2026 — Present",
    current: true,
    highlights: [
      "Designed, developed, and deployed AI-powered applications for enterprise clients.",
      "Built and scaled backend-intensive features, including vector search systems and agentic AI orchestration workflows.",
      "Led frontend architecture decisions and developed reusable component systems across multiple products.",
    ],
  },
  {
    company: "Ageit Endorese",
    title: "Full Stack Developer",
    period: "May 2025 — Dec 2025",
    highlights: [
      "Developed and delivered full-stack web applications using the MERN stack.",
      "Created and maintained an internal UI component library, improving development efficiency and ensuring design consistency across products.",
      "Built an HRMS platform for internal operations, enabling employee management, payroll processing, and performance review workflows.",
    ],
  },
  {
    company: "Freelance",
    title: "Frontend Developer",
    period: "Dec 2024 — Mar 2025",
    highlights: [
      "Designed and developed responsive frontend applications using React, Tailwind CSS, and modern web technologies for client projects.",
    ],
  },
];
