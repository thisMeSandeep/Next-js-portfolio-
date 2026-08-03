import { SectionHeader } from "@/components/ui/section-header";
import { stackGroups, stackSection } from "@/data/stack";
import { cn } from "@/lib/utils";

const trafficLights = [
  "bg-terminal-red",
  "bg-terminal-amber",
  "bg-terminal-green",
];

export function Stack() {
  const { aside, file } = stackSection;

  return (
    <section id="stack" className="bg-canvas">
      <div className="container-content py-section">
        <SectionHeader
          index={stackSection.index}
          label={stackSection.label}
          meta={stackSection.meta}
          heading={stackSection.heading}
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-[22rem_1fr]">
          <div>
            <h3 className="text-title text-ink">{aside.title}</h3>
            <p className="mt-5 max-w-[24rem] text-body-sm text-ink-muted">
              {aside.description}
            </p>
          </div>

          <div className="overflow-hidden rounded-lg border border-border bg-surface">
            <div className="flex items-center gap-[10px] border-b border-border bg-surface-muted px-4 py-3">
              <div className="flex items-center gap-[5px]" aria-hidden>
                {trafficLights.map((color) => (
                  <span
                    key={color}
                    className={cn("size-[11px] rounded-pill", color)}
                  />
                ))}
              </div>

              <p className="truncate font-mono text-mono-sm text-ink-faint">
                {file.directory} / <span className="text-ink-secondary">{file.name}</span>
              </p>

              <p className="ml-auto flex items-center gap-2 font-mono text-mono-sm text-ink-faint">
                <span className="size-[6px] rounded-pill bg-success" aria-hidden />
                {file.status}
              </p>
            </div>

            <div className="pt-6">
              <div className="grid sm:grid-cols-2">
                {stackGroups.map((group, index) => (
                  <section
                    key={group.label}
                    className={cn(
                      "p-6",
                      index % 2 === 1 && "sm:border-l sm:border-border",
                      index > 1 && "border-t border-border",
                    )}
                  >
                    <h4 className="flex items-center gap-2">
                      <span
                        className="size-[5px] rounded-pill bg-border-strong"
                        aria-hidden
                      />
                      <span className="font-mono text-mono-xs tracking-[0.1em] text-ink-faint uppercase">
                        {group.label}
                      </span>
                    </h4>

                    <ul className="mt-4 space-y-2">
                      {group.items.map((item) => (
                        <li
                          key={item.name}
                          className="flex items-baseline justify-between gap-4"
                        >
                          <span className="font-mono text-[0.875rem] leading-[1.4] text-ink">
                            {item.name}
                          </span>
                          <span className="shrink-0 font-mono text-mono-xs tracking-[0.08em] text-ink-faint uppercase">
                            {item.tag}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
