import fs from "node:fs/promises";
import path from "node:path";

import matter from "gray-matter";
import { cache } from "react";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode, {
  type Options as PrettyCodeOptions,
} from "rehype-pretty-code";
import rehypeRaw from "rehype-raw";
import rehypeSlug from "rehype-slug";
import rehypeStringify from "rehype-stringify";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";

/** Frontmatter every post must declare, mirroring an Astro content collection. */
export type PostFrontmatter = {
  title: string;
  description: string;
  /** ISO date string — `date: 2026-05-02` in the frontmatter. */
  date: string;
  tags: string[];
  /** Hidden from the index in production builds. */
  draft: boolean;
};

export type PostSummary = PostFrontmatter & {
  slug: string;
  /** Whole minutes, floor of 1. */
  readingTime: number;
};

export type Post = PostSummary & {
  /** Rendered body — already sanitised by authorship, not user input. */
  html: string;
};

const CONTENT_DIR = path.join(process.cwd(), "content", "blog");
const WORDS_PER_MINUTE = 200;

const prettyCodeOptions: PrettyCodeOptions = {
  // Both themes render at build time; CSS picks one per data-theme.
  theme: { light: "github-light", dark: "github-dark" },
  defaultLang: "plaintext",
  // The .prose styles own the code block chrome.
  keepBackground: false,
};

const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  // allowDangerousHtml + rehypeRaw keeps inline HTML working, as Astro does.
  .use(remarkRehype, { allowDangerousHtml: true })
  .use(rehypeRaw)
  .use(rehypeSlug)
  .use(rehypeAutolinkHeadings, {
    behavior: "wrap",
    properties: { className: ["heading-anchor"] },
  })
  .use(rehypePrettyCode, prettyCodeOptions)
  .use(rehypeStringify, { allowDangerousHtml: true });

function requireString(value: unknown, field: string, slug: string): string {
  if (typeof value !== "string" || value.trim() === "") {
    throw new Error(
      `content/blog/${slug}.md — frontmatter field "${field}" is required.`,
    );
  }
  return value.trim();
}

/** YAML turns an unquoted `2026-05-02` into a Date; accept either form. */
function requireDate(value: unknown, slug: string): string {
  if (value instanceof Date) return value.toISOString().slice(0, 10);

  const raw = requireString(value, "date", slug);
  if (Number.isNaN(Date.parse(raw))) {
    throw new Error(
      `content/blog/${slug}.md — frontmatter "date" is not a valid date: ${raw}`,
    );
  }
  return raw;
}

function readingTimeOf(body: string): number {
  const words = body.trim().split(/\s+/u).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

type ParsedPost = { frontmatter: PostSummary; body: string };

function parsePost(slug: string, file: string): ParsedPost {
  const { data, content } = matter(file);

  return {
    frontmatter: {
      slug,
      title: requireString(data.title, "title", slug),
      description: requireString(data.description, "description", slug),
      date: requireDate(data.date, slug),
      tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
      draft: data.draft === true,
      readingTime: readingTimeOf(content),
    },
    body: content,
  };
}

async function readPost(slug: string): Promise<ParsedPost | null> {
  try {
    const file = await fs.readFile(path.join(CONTENT_DIR, `${slug}.md`), "utf8");
    return parsePost(slug, file);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw error;
  }
}

/** Drafts stay visible in dev so they can be previewed. */
const includeDrafts = process.env.NODE_ENV !== "production";

/** All published posts, newest first. */
export const getAllPosts = cache(async (): Promise<PostSummary[]> => {
  let entries: string[];
  try {
    entries = await fs.readdir(CONTENT_DIR);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }

  const slugs = entries
    .filter((entry) => entry.endsWith(".md"))
    .map((entry) => entry.replace(/\.md$/u, ""));

  const posts = await Promise.all(
    slugs.map(async (slug) => {
      const file = await fs.readFile(
        path.join(CONTENT_DIR, `${slug}.md`),
        "utf8",
      );
      return parsePost(slug, file).frontmatter;
    }),
  );

  return posts
    .filter((post) => includeDrafts || !post.draft)
    .sort((a, b) => b.date.localeCompare(a.date));
});

/** A single post with its body rendered to HTML, or null when the slug is unknown. */
export const getPost = cache(async (slug: string): Promise<Post | null> => {
  const parsed = await readPost(slug);
  if (!parsed) return null;
  if (parsed.frontmatter.draft && !includeDrafts) return null;

  const html = String(await processor.process(parsed.body));
  return { ...parsed.frontmatter, html };
});

/** Stable across server and client — no locale or timezone drift. */
export function formatPostDate(date: string): string {
  return new Intl.DateTimeFormat("en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
}
