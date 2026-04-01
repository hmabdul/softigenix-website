"use client";

import Link from "next/link";
import { motion } from "framer-motion";

type CaseStudyCardProps = {
  title: string;
  challenge: string;
  solution: string;
  technology: string;
  outcome: string;
  href?: string;
  linkText?: string;
};

export function CaseStudyCard({
  title,
  challenge,
  solution,
  technology,
  outcome,
  href = "/case-studies",
  linkText = "Read full case study",
}: CaseStudyCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="card-agency-lg"
    >
      <h3 className="text-xl font-bold text-slate-900">{title}</h3>
      <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wider text-sky-800">Client challenge</dt>
          <dd className="mt-1 text-sm text-slate-600">{challenge}</dd>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wider text-sky-800">Solution architecture</dt>
          <dd className="mt-1 text-sm text-slate-600">{solution}</dd>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wider text-sky-800">Technology used</dt>
          <dd className="mt-1 text-sm text-slate-600">{technology}</dd>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wider text-sky-800">Business outcome</dt>
          <dd className="mt-1 text-sm text-slate-600">{outcome}</dd>
        </div>
      </dl>
      <Link href={href} className="mt-6 inline-flex items-center text-sm font-semibold text-sky-800 hover:text-sky-950">
        {linkText} <span className="ml-1">→</span>
      </Link>
    </motion.article>
  );
}
