import { SectionHeader } from "@/components/ui/section-header";
import { experienceSection, roles } from "@/data/experience";

export function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-border-faint bg-canvas"
    >
      <div className="container-content py-section">
        <SectionHeader
          index={experienceSection.index}
          label={experienceSection.label}
          meta={experienceSection.meta}
          heading={experienceSection.heading}
        />

        <ol className="mt-16">
          {roles.map((role) => (
            <li
              key={role.company}
              className="group grid gap-x-12 gap-y-6 border-t border-border py-10 last:border-b lg:grid-cols-[minmax(0,17rem)_1fr]"
            >
              <div>
                <div className="flex items-center gap-[10px]">
                  <h3 className="text-title text-ink">{role.company}</h3>
                  {role.current && (
                    <span
                      className="size-[6px] shrink-0 rounded-pill bg-success"
                      aria-hidden
                    />
                  )}
                </div>

                <p className="mt-2 text-body-sm text-ink-secondary">
                  {role.title}
                </p>

                <p className="mt-5 font-mono text-mono-sm text-ink-faint">
                  {role.period}
                </p>
              </div>

              <ul className="space-y-3">
                {role.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex gap-3 text-body-sm text-ink-muted"
                  >
                    <span
                      className="mt-[0.6em] size-[5px] shrink-0 rounded-pill bg-border-strong transition-colors duration-[var(--duration-base)] ease-out-soft group-hover:bg-accent"
                      aria-hidden
                    />
                    {highlight}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
