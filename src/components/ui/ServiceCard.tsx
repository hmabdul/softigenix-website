"use client";

import Link from "next/link";
import { motion } from "framer-motion";

type ServiceCardProps = {
  title: string;
  description: string;
  href: string;
  icon?: string;
  index?: number;
};

export function ServiceCard({ title, description, href, icon, index = 0 }: ServiceCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group relative card-agency"
    >
      {icon && <span className="text-2xl" aria-hidden>{icon}</span>}
      <h3 className={`${icon ? "mt-4 " : ""}text-lg font-semibold text-slate-900`}>
        <Link href={href} className="after:absolute after:inset-0 focus:outline-none">
          {title}
        </Link>
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
      <Link href={href} className="mt-5 inline-flex items-center text-sm font-semibold text-sky-800 hover:text-sky-950">
        Learn more <span className="ml-1">→</span>
      </Link>
    </motion.article>
  );
}
