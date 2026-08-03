"use client";

import { ArrowUpRight } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";

import { selectedWork, type Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
  index: number;
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <div className="relative h-[560px] overflow-hidden rounded-lg border border-border bg-surface sm:h-[480px] lg:h-[380px]">
      <AnimatePresence initial={false}>
        <motion.article
          key={project.name}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 grid grid-rows-[200px_1fr] lg:grid-cols-2 lg:grid-rows-1"
        >
          <div className="relative overflow-hidden bg-surface-muted">
            <Image
              src={project.image}
              alt={`${project.title} interface`}
              fill
              sizes="(min-width: 1024px) 380px, 100vw"
              className="object-cover"
              priority={index === 0}
            />
          </div>

          <div className="flex flex-col p-6 lg:p-8">
            <div className="flex items-baseline justify-between font-mono text-mono-sm text-ink-faint">
              <span>/ {String(index + 1).padStart(2, "0")}</span>
              <span>{project.year}</span>
            </div>

            <h3 className="mt-7 text-title text-ink lg:text-title-lg">
              {project.title}
            </h3>

            <p className="mt-4 max-w-[34ch] text-body-sm text-ink-muted lg:text-body">
              {project.description}
            </p>

            <ul className="mt-5 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-pill border border-border bg-surface-muted px-3 py-1.5 font-mono text-mono-xs tracking-[0.08em] text-ink-secondary uppercase"
                >
                  {tag}
                </li>
              ))}
            </ul>

            <div className="mt-auto flex items-center justify-between border-t border-border-faint pt-4">
              <Link
                href={project.href}
                className="group flex items-center gap-1.5 text-[0.9375rem] font-medium text-ink"
              >
                {selectedWork.action}
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-[var(--duration-base)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
              <span className="font-mono text-mono-sm text-ink-faint">
                {project.status}
              </span>
            </div>
          </div>
        </motion.article>
      </AnimatePresence>
    </div>
  );
}
