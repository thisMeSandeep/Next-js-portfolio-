import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function BlogNotFound() {
  return (
    <div className="container-content py-section">
      <p className="eyebrow">404</p>
      <h1 className="mt-8 max-w-[30rem] text-heading text-ink md:text-heading-lg">
        That post doesn&apos;t exist — or hasn&apos;t been published yet.
      </h1>

      <div className="mt-10">
        <Button href="/blog" variant="outline" size="md">
          Back to all writing
        </Button>
      </div>

      <Link
        href="/"
        className="mt-6 inline-block font-mono text-mono-sm text-ink-faint transition-colors duration-[var(--duration-fast)] hover:text-ink"
      >
        Or return home
      </Link>
    </div>
  );
}
