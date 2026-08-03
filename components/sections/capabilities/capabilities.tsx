"use client";

import { motion } from "motion/react";

import { capabilityIcons } from "@/components/sections/capabilities/capability-icons";
import { SectionHeader } from "@/components/ui/section-header";
import { capabilities, capabilitiesSection } from "@/data/capabilities";

export function Capabilities() {
  return (
    <section id="capabilities" className="bg-canvas">
      <div className="container-content py-section">
        <SectionHeader
          index={capabilitiesSection.index}
          label={capabilitiesSection.label}
          meta={capabilitiesSection.meta}
          heading={capabilitiesSection.heading}
          headingClassName="max-w-[36rem]"
        />

        <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((capability, index) => {
            const Icon = capabilityIcons[capability.icon];

            return (
              <motion.li
                key={capability.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  duration: 0.5,
                  ease: [0.22, 1, 0.36, 1],
                  delay: index * 0.08,
                }}
                className="flex flex-col rounded-lg border border-border bg-surface p-8"
              >
                <div className="flex items-start justify-between">
                  <span className="text-ink-faint">
                    <Icon />
                  </span>
                  <span className="font-mono text-mono-sm text-ink-faint">
                    — {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="mt-7 text-title text-ink">{capability.title}</h3>

                <p className="mt-5 text-body text-ink-muted">
                  {capability.description}
                </p>

                <ul className="mt-auto grid grid-flow-col grid-rows-3 gap-x-4 gap-y-[6px] border-t border-border-faint pt-5">
                  {capability.tools.map((tool) => (
                    <li key={tool} className="flex items-center gap-2">
                      <span
                        className="size-[4px] shrink-0 rounded-pill bg-border-strong"
                        aria-hidden
                      />
                      <span className="font-mono text-mono-sm text-ink-secondary">
                        {tool}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
