import { cn } from "@/lib/utils";

type SectionHeaderProps = {
  /** Two-digit section number, e.g. "01". Omitted on standalone pages. */
  index?: string;
  label: string;
  /** Right-aligned mono note, e.g. "2024–2025". */
  meta?: string;
  heading: string;
  headingClassName?: string;
  className?: string;
};

export function SectionHeader({
  index,
  label,
  meta,
  heading,
  headingClassName,
  className,
}: SectionHeaderProps) {
  return (
    <div className={className}>
      <div className="flex items-baseline justify-between gap-6">
        <p className="eyebrow">
          {index && <span className="text-ink-faint/70">{index} </span>}
          <span className="text-ink-secondary">{label}</span>
        </p>
        {meta && <p className="eyebrow">{meta}</p>}
      </div>

      <h2
        className={cn(
          "mt-14 max-w-[34rem] text-heading text-ink md:text-heading-lg",
          headingClassName,
        )}
      >
        {heading}
      </h2>
    </div>
  );
}
