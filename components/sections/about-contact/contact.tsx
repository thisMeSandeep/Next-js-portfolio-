import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";

import { Button } from "@/components/ui/button";
import { contactSection } from "@/data/contact";

export function Contact() {
  const { actions } = contactSection;

  return (
    <section
      id="contact"
      className="container-content pt-40 pb-section lg:pt-[15.5rem]"
    >
      <div className="ml-auto max-w-[30rem] text-right">
        <p className="eyebrow">
          <span className="text-ink-faint/70">{contactSection.index}</span>{" "}
          <span className="text-ink-secondary">{contactSection.label}</span>
        </p>

        <h2 className="mt-9 ml-auto max-w-[23.5rem] text-[1.75rem] leading-[1.3] tracking-[-0.02em] text-ink md:text-[2.125rem]">
          {contactSection.heading}
        </h2>

        <p className="mt-5 text-body text-ink-muted">
          {contactSection.description}
        </p>

        <div className="mt-9 flex flex-wrap justify-end gap-3.5">
          <Button href={actions.primary.href} variant="accent">
            {actions.primary.label}
            <ArrowUpRight size={16} weight="bold" />
          </Button>
          <Button href={actions.secondary.href} variant="outline">
            {actions.secondary.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
