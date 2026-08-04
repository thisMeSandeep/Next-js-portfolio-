"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type SectionLinkProps = Omit<
  React.ComponentPropsWithoutRef<typeof Link>,
  "href"
> & {
  href: string;
};

/**
 * Section anchors ("#work") only resolve on the home page. Away from it —
 * /blog, /blog/[slug] — they need the route prefix, while staying bare "#"
 * links at home so Lenis keeps handling the smooth jump.
 */
export function useSectionHref(href: string): string {
  const pathname = usePathname();
  return href.startsWith("#") && pathname !== "/" ? `/${href}` : href;
}

export function SectionLink({ href, ...props }: SectionLinkProps) {
  return <Link href={useSectionHref(href)} {...props} />;
}
