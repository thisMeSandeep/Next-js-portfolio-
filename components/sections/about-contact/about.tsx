import { aboutFacts, aboutSection } from "@/data/about";

export function About() {
  return (
    <section id="about" className="container-content pt-section">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_22.5rem] lg:gap-x-[4.5rem]">
        <div className="max-w-[31rem]">
          <div className="flex items-baseline justify-between gap-6">
            <p className="eyebrow">
              <span className="text-ink-faint/70">{aboutSection.index}</span>{" "}
              <span className="text-ink-secondary">{aboutSection.label}</span>
            </p>
            <p className="eyebrow">{aboutSection.meta}</p>
          </div>

          <h2 className="mt-14 text-[1.75rem] leading-[1.33] tracking-[-0.02em] text-ink md:text-[2rem]">
            {aboutSection.heading}
          </h2>
        </div>

        <dl className="border-b border-border lg:mt-[3.75rem]">
          {aboutFacts.map((fact) => (
            <div
              key={fact.label}
              className="flex min-h-[52px] items-center justify-between gap-6 border-t border-border"
            >
              <dt className="font-mono text-mono-xs tracking-[0.1em] text-ink-faint uppercase">
                {fact.label}
              </dt>
              <dd className="text-right font-mono text-[0.8125rem] text-ink">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
