"use client";

import Link from "next/link";
import { motion } from "framer-motion";

type PostMeta = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
};

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function InsightsList({ posts }: { posts: PostMeta[] }) {
  return (
    <div className="grid gap-8 sm:grid-cols-2">
      {posts.map((post, i) => (
        <motion.article
          key={post.slug}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: i * 0.06 }}
          className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-primary-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-primary-800"
        >
          <p className="text-sm font-medium text-primary-600 dark:text-primary-400">
            {post.category}
          </p>
          <time dateTime={post.date} className="mt-1 block text-sm text-slate-500 dark:text-slate-400">
            {formatDate(post.date)}
          </time>
          <h3 className="mt-3 text-xl font-semibold text-slate-900 dark:text-white">
            <Link href={`/insights/${post.slug}`} className="hover:underline focus:outline-none">
              {post.title}
            </Link>
          </h3>
          <p className="mt-2 text-slate-600 dark:text-slate-400">{post.excerpt}</p>
          <Link
            href={`/insights/${post.slug}`}
            className="mt-4 inline-flex items-center text-sm font-medium text-primary-600 dark:text-primary-400"
          >
            Read more
            <span className="ml-1">→</span>
          </Link>
        </motion.article>
      ))}
    </div>
  );
}
