"use client";

import { useState } from "react";

import { ProjectCard } from "@/components/sections/selected-work/project-card";
import { ProjectList } from "@/components/sections/selected-work/project-list";
import { ProjectTimeline } from "@/components/sections/selected-work/project-timeline";
import { SectionHeader } from "@/components/ui/section-header";
import { projects, selectedWork } from "@/data/projects";
import { useSliderTimer } from "@/lib/hooks/use-slider-timer";

export function SelectedWork() {
  const [paused, setPaused] = useState(false);
  const { index, progress, goTo, next, previous } = useSliderTimer({
    count: projects.length,
    durationMs: selectedWork.autoplayMs,
    paused,
  });

  return (
    <section id="work" className="bg-canvas">
      <div className="container-content py-section">
        <SectionHeader
          index={selectedWork.index}
          label={selectedWork.label}
          meta={selectedWork.meta}
          heading={selectedWork.heading}
        />

        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
          className="mt-16 grid gap-10 lg:grid-cols-[18.75rem_1fr_6.25rem] lg:gap-0"
        >
          <ProjectList
            projects={projects}
            activeIndex={index}
            progress={progress}
            onSelect={goTo}
            onPrevious={previous}
            onNext={next}
          />

          <ProjectCard project={projects[index]} index={index} />

          <div className="hidden pl-[4.125rem] lg:block">
            <ProjectTimeline
              projects={projects}
              activeIndex={index}
              progress={progress}
              onSelect={goTo}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
