"use client";

import { motion } from "framer-motion";

export type FAQItem = { question: string; answer: string };

type FAQSectionProps = {
  items: FAQItem[];
  heading?: string;
  id?: string;
  className?: string;
};

export function FAQSection({
  items,
  heading = "Frequently asked questions",
  id = "faq",
  className = "",
}: FAQSectionProps) {
  return (
    <section id={id} className={`border-t border-slate-200/90 bg-white py-16 ${className}`} aria-labelledby={`${id}-heading`}>
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 id={`${id}-heading`} className="text-2xl font-bold text-slate-900">
          {heading}
        </h2>
        <dl className="mt-8 space-y-8">
          {items.map((item, i) => (
            <motion.div
              key={item.question}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <dt className="text-lg font-medium text-slate-900">{item.question}</dt>
              <dd className="mt-2 text-slate-600">{item.answer}</dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  );
}
