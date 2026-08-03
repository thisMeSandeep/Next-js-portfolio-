import { focusAreas } from "@/data/below-hero";

export function BelowHero() {
  return (
    <section className="border-b border-border bg-canvas">
      <div className="container-content py-9 lg:pb-0">
        <ul className="grid grid-cols-2 gap-y-8 sm:grid-cols-3 lg:grid-cols-5 lg:gap-y-0 lg:divide-x lg:divide-border">
          {focusAreas.map((area, index) => (
            <li key={area.label} className="lg:pb-9 lg:pl-5 lg:first:pl-0">
              <span className="font-mono text-mono-sm tracking-[0.1em] text-ink-faint">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="mt-3 text-[0.9375rem] text-ink">{area.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
