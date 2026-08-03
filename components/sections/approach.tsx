import { SectionHeader } from "@/components/ui/section-header";
import { approachSection, approachSteps } from "@/data/approach";

export function Approach() {
  return (
    <section id="approach" className="border-b border-border-faint bg-canvas">
      <div className="container-content py-section">
        <SectionHeader
          index={approachSection.index}
          label={approachSection.label}
          meta={approachSection.meta}
          heading={approachSection.heading}
        />

        <ol className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4">
          {approachSteps.map((step, index) => (
            <li
              key={step.title}
              className="group relative border-t border-border px-6 py-8 sm:max-lg:[&:nth-child(2n)]:border-l lg:border-l lg:first:border-l-0"
            >
              {/* Sits on top of the border and grows to cover it on hover. */}
              <span
                aria-hidden
                className="absolute -top-px left-0 h-px w-6 bg-ink transition-[width] duration-[var(--duration-slow)] ease-out-soft group-hover:w-full"
              />

              <p className="font-mono text-mono-sm text-ink-faint">
                — Step {String(index + 1).padStart(2, "0")}
              </p>

              <h3 className="mt-4 text-title-sm font-medium text-ink">
                {step.title}
              </h3>

              <p className="mt-5 text-body-sm text-ink-muted">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
