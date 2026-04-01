import fs from "fs";
import path from "path";
import React from "react";
import matter from "gray-matter";
import { compileMDX } from "next-mdx-remote/rsc";

const CONTENT_DIR = path.join(process.cwd(), "content", "insights");

export interface PostMeta {
  title: string;
  excerpt: string;
  date: string;
  category: string;
}

// Static fallback when no MDX file exists (for initial seed posts)
const staticPosts: Record<string, PostMeta> = {
  "enterprise-generative-ai-guide": {
    title: "A practical guide to enterprise generative AI",
    excerpt:
      "How to prioritize use cases, manage risk, and scale generative AI across the organization.",
    date: "2024-03-01",
    category: "AI",
  },
  "rag-architecture-patterns": {
    title: "RAG architecture patterns for enterprise",
    excerpt:
      "Retrieval-augmented generation: patterns, tooling, and governance for production RAG systems.",
    date: "2024-02-15",
    category: "Generative AI",
  },
  "cloud-migration-checklist": {
    title: "Cloud migration checklist for SAP and ERP",
    excerpt:
      "A structured approach to moving SAP and core ERP workloads to the cloud without disruption.",
    date: "2024-02-01",
    category: "Cloud",
  },
  "ai-agents-guardrails": {
    title: "Building enterprise AI agents with guardrails",
    excerpt:
      "Designing autonomous and assistive agents with safety, observability, and control.",
    date: "2024-01-20",
    category: "AI Agents",
  },
};

function getMdxPath(slug: string): string {
  return path.join(CONTENT_DIR, `${slug}.mdx`);
}

function slugFromFilename(filename: string): string {
  return filename.replace(/\.mdx?$/, "");
}

export async function getAllPostSlugs(): Promise<string[]> {
  try {
    if (!fs.existsSync(CONTENT_DIR)) {
      return Object.keys(staticPosts);
    }
    const files = fs.readdirSync(CONTENT_DIR);
    const mdxSlugs = files
      .filter((f) => f.endsWith(".mdx"))
      .map(slugFromFilename);
    const staticSlugs = Object.keys(staticPosts);
    const combined = new Set([...mdxSlugs, ...staticSlugs]);
    return Array.from(combined).sort();
  } catch {
    return Object.keys(staticPosts);
  }
}

export type PostResult = {
  title: string;
  excerpt: string;
  date: string;
  category: string;
  content: React.ReactElement;
};

export async function getPostBySlug(slug: string): Promise<PostResult> {
  const mdxPath = getMdxPath(slug);

  if (fs.existsSync(mdxPath)) {
    const raw = fs.readFileSync(mdxPath, "utf-8");
    const { data, content } = matter(raw);
    const meta = data as PostMeta;
    const compiled = await compileMDX({
      source: content,
      options: { parseFrontmatter: true },
    });
    return {
      title: meta.title ?? slug,
      excerpt: meta.excerpt ?? "",
      date: meta.date ?? "",
      category: meta.category ?? "Insights",
      content: compiled.content as React.ReactElement,
    };
  }

  const staticMeta = staticPosts[slug];
  if (staticMeta) {
    return {
      ...staticMeta,
      content: React.createElement(
        "div",
        { className: "space-y-6" },
        React.createElement("p", null, staticMeta.excerpt),
        React.createElement(
          "p",
          { className: "text-slate-600 dark:text-slate-400" },
          "Full article coming soon. In the meantime, ",
          React.createElement("a", { href: "/contact", className: "text-primary-600 dark:text-primary-400 underline" }, "contact us"),
          " to discuss your AI or cloud initiatives."
        )
      ),
    };
  }

  throw new Error("Post not found");
}

export function getStaticPostList(): Array<PostMeta & { slug: string }> {
  return Object.entries(staticPosts).map(([slug, meta]) => ({ slug, ...meta }));
}

/** Returns all posts (MDX + static) with meta, sorted by date descending */
export async function getAllPostsMeta(): Promise<Array<PostMeta & { slug: string }>> {
  const slugs = await getAllPostSlugs();
  const results: Array<PostMeta & { slug: string }> = [];
  for (const slug of slugs) {
    const meta = staticPosts[slug];
    if (meta) {
      results.push({ slug, ...meta });
      continue;
    }
    const mdxPath = getMdxPath(slug);
    if (fs.existsSync(mdxPath)) {
      const raw = fs.readFileSync(mdxPath, "utf-8");
      const { data } = matter(raw);
      const frontmatter = data as PostMeta;
      results.push({
        slug,
        title: frontmatter.title ?? slug,
        excerpt: frontmatter.excerpt ?? "",
        date: frontmatter.date ?? "",
        category: frontmatter.category ?? "Insights",
      });
    }
  }
  results.sort((a, b) => (b.date || "").localeCompare(a.date || ""));
  return results;
}
