import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";

import { formatPostDate, type PostSummary } from "@/lib/blog";

export function PostRow({ post }: { post: PostSummary }) {
  return (
    <li className="border-t border-border last:border-b">
      <Link
        href={`/blog/${post.slug}`}
        className="group grid gap-x-12 gap-y-4 py-9 lg:grid-cols-[10rem_1fr_2rem]"
      >
        <div className="flex items-center gap-3 font-mono text-mono-sm text-ink-faint lg:block">
          <time dateTime={post.date}>{formatPostDate(post.date)}</time>
          <span className="lg:hidden" aria-hidden>
            ·
          </span>
          <p className="lg:mt-2">{post.readingTime} min read</p>
        </div>

        <div>
          <h2 className="text-title text-ink transition-colors duration-[var(--duration-base)] group-hover:text-accent">
            {post.title}
            {post.draft && (
              <span className="ml-3 align-middle font-mono text-mono-xs tracking-[0.1em] text-ink-faint uppercase">
                Draft
              </span>
            )}
          </h2>

          <p className="mt-3 max-w-[38rem] text-body-sm text-ink-muted">
            {post.description}
          </p>

          {post.tags.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-pill border border-border px-3 py-1 font-mono text-mono-xs tracking-[0.08em] text-ink-faint uppercase"
                >
                  {tag}
                </li>
              ))}
            </ul>
          )}
        </div>

        <ArrowUpRight
          size={18}
          aria-hidden
          className="hidden text-ink-faint transition-[color,transform] duration-[var(--duration-base)] ease-out-soft group-hover:-translate-y-[2px] group-hover:translate-x-[2px] group-hover:text-ink lg:block lg:justify-self-end"
        />
      </Link>
    </li>
  );
}
