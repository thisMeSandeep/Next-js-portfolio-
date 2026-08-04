import type { Metadata } from "next";

import { PostRow } from "@/components/blog/post-row";
import { SectionHeader } from "@/components/ui/section-header";
import { blogIndex, blogMeta } from "@/data/blog";
import { getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: blogMeta.title,
  description: blogMeta.description,
};

export default async function BlogIndexPage() {
  const posts = await getAllPosts();

  return (
    <div className="container-content py-section">
      <SectionHeader
        label={blogIndex.label}
        meta={`${posts.length} ${posts.length === 1 ? "post" : "posts"}`}
        heading={blogIndex.heading}
      />

      {posts.length === 0 ? (
        <p className="mt-16 text-body text-ink-muted">{blogIndex.empty}</p>
      ) : (
        <ol className="mt-16">
          {posts.map((post) => (
            <PostRow key={post.slug} post={post} />
          ))}
        </ol>
      )}
    </div>
  );
}
