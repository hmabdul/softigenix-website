"use client";

import Link from "next/link";
import { motion } from "framer-motion";

type BlogCardProps = {
  title: string;
  excerpt: string;
  slug: string;
  category: string;
  date: string;
  index?: number;
};

export function BlogCard({ title, excerpt, slug, category, date, index = 0 }: BlogCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="card-agency"
    >
      <p className="text-sm font-semibold text-sky-800">{category}</p>
      <time dateTime={date} className="mt-1 block text-sm text-slate-500">
        {new Date(date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
      </time>
      <h3 className="mt-3 text-lg font-semibold text-slate-900">
        <Link href={`/insights/${slug}`} className="hover:underline focus:outline-none">
          {title}
        </Link>
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">{excerpt}</p>
      <Link
        href={`/insights/${slug}`}
        className="mt-5 inline-flex items-center text-sm font-semibold text-sky-800 hover:text-sky-950"
      >
        Read more <span className="ml-1">→</span>
      </Link>
    </motion.article>
  );
}
