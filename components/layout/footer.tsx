import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";

import { SectionLink } from "@/components/layout/section-link";
import { footer, footerColumns } from "@/data/footer";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-canvas">
      <div className="container-content pt-20 pb-11">
        <div className="grid grid-cols-2 gap-y-12 lg:grid-cols-[41%_20.5%_20.5%_18%] lg:gap-y-0">
          <div className="col-span-2 lg:col-span-1">
            <p className="flex items-center gap-2 text-[1rem] font-semibold tracking-tight text-ink">
              <span className="size-[6px] rounded-pill bg-accent" aria-hidden />
              {site.name}
            </p>

            <p className="mt-5 max-w-[18.5rem] text-body-sm text-ink-muted">
              {footer.description}
            </p>

            <div className="mt-36">
              <p className="eyebrow">{footer.now.label}</p>
              {footer.now.lines.map((line, index) => (
                <p
                  key={line}
                  className={
                    index === 0
                      ? "mt-4 text-[0.9375rem] text-ink"
                      : "mt-2 text-[0.9375rem] text-ink-muted"
                  }
                >
                  {line}
                </p>
              ))}
            </div>
          </div>

          {footerColumns.map((column) => (
            <nav key={column.title}>
              <p className="eyebrow">{column.title}</p>

              <ul className="mt-5 space-y-[10px]">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <SectionLink
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noreferrer" : undefined}
                      className="inline-flex items-center gap-1 text-[0.9375rem] text-ink-secondary transition-colors duration-[var(--duration-fast)] hover:text-ink"
                    >
                      {link.label}
                      {link.external && (
                        <ArrowUpRight size={12} className="text-ink-faint" />
                      )}
                    </SectionLink>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-3 border-t border-border-faint pt-7">
          <p className="font-mono text-mono-sm text-ink-faint">
            {footer.legal.prefix}{" "}
            <span className="font-medium text-ink-secondary">{site.name}</span>
          </p>
          <p className="font-mono text-mono-sm text-ink-faint">
            {footer.legal.updated}
          </p>
        </div>
      </div>
    </footer>
  );
}
