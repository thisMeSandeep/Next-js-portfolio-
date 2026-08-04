import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { blogIndex } from "@/data/blog";
import { formatPostDate, getAllPosts, getPost } from "@/lib/blog";

type PostPageProps = { params: Promise<{ slug: string }> };

/** Every post is known at build time — render them all statically. */
export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      tags: post.tags,
    },
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  return (
    <article className="container-content py-section">
      <div className="mx-auto w-full max-w-[46rem]">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 font-mono text-mono-sm text-ink-faint transition-colors duration-[var(--duration-fast)] hover:text-ink"
        >
          <ArrowLeft size={13} aria-hidden />
          {blogIndex.backLabel}
        </Link>

        <header className="mt-10">
          <h1 className="text-heading text-ink md:text-heading-lg">
            {post.title}
          </h1>

          <p className="mt-6 text-body-lg text-ink-secondary">
            {post.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-border pt-6 font-mono text-mono-sm text-ink-faint">
            <time dateTime={post.date}>{formatPostDate(post.date)}</time>
            <span aria-hidden>·</span>
            <span>{post.readingTime} min read</span>

            {post.tags.length > 0 && (
              <>
                <span aria-hidden>·</span>
                <span className="tracking-[0.08em] uppercase">
                  {post.tags.join(" / ")}
                </span>
              </>
            )}
          </div>
        </header>

        {/* Body comes from local markdown files, not user input. */}
        <div
          className="prose mt-14"
          dangerouslySetInnerHTML={{ __html: post.html }}
        />

        <footer className="mt-20 border-t border-border pt-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 font-mono text-mono-sm text-ink-faint transition-colors duration-[var(--duration-fast)] hover:text-ink"
          >
            <ArrowLeft size={13} aria-hidden />
            {blogIndex.backLabel}
          </Link>
        </footer>
      </div>
    </article>
  );
}
