import type { Metadata } from "next";
import Link from "next/link";
import { WebPageStructuredData } from "@/components/StructuredData";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Explore how Softigenix helps enterprises with AI, cloud transformation, SAP, and digital commerce. Real outcomes, real industries.",
  openGraph: {
    title: "Case Studies | Softigenix",
    description: "Enterprise AI, cloud, and digital transformation case studies.",
  },
};

const caseStudies = [
  {
    title: "Global manufacturer: AI-powered supply chain planning",
    excerpt:
      "How we helped a Fortune 500 manufacturer reduce planning cycle time and improve forecast accuracy using AI and cloud.",
    industry: "Manufacturing",
    outcomes: ["Faster planning cycles", "Higher forecast accuracy", "Unified data platform"],
    href: "#",
  },
  {
    title: "Financial services: Generative AI for knowledge and compliance",
    excerpt:
      "Deployment of secure RAG and generative AI for internal knowledge and compliance support at a major bank.",
    industry: "Financial Services",
    outcomes: ["Faster knowledge retrieval", "Consistent compliance support", "Controlled rollout"],
    href: "#",
  },
  {
    title: "Retailer: Headless commerce and personalization",
    excerpt:
      "Modern commerce platform and AI-driven personalization for a multi-brand retailer.",
    industry: "Retail",
    outcomes: ["Unified commerce", "Improved conversion", "Scalable architecture"],
    href: "#",
  },
  {
    title: "Energy company: Cloud and SAP S/4HANA transformation",
    excerpt:
      "Cloud migration and SAP S/4HANA implementation with integrated analytics and AI use cases.",
    industry: "Energy & Utilities",
    outcomes: ["Modern ERP", "Cloud-native analytics", "AI-ready foundation"],
    href: "#",
  },
];

export default function CaseStudiesPage() {
  return (
    <>
      <WebPageStructuredData
        name="Case Studies | Softigenix"
        description="Enterprise AI, cloud, and digital transformation case studies."
        url={absoluteUrl("/case-studies")}
      />
      <section className="border-b border-slate-200 bg-slate-50/50 py-16 dark:border-slate-800 dark:bg-slate-900/30 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              Case studies
            </h1>
            <p className="mt-6 text-lg text-slate-600 dark:text-slate-400">
              How we help enterprises modernize with AI, cloud, and enterprise platforms. Real challenges, measurable outcomes.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24" aria-labelledby="case-studies-list">
        <h2 id="case-studies-list" className="sr-only">
          Case studies
        </h2>
        <div className="space-y-12">
          {caseStudies.map((study, i) => (
            <article
              key={study.title}
              className="rounded-xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <p className="text-sm font-medium uppercase tracking-wider text-primary-600 dark:text-primary-400">
                {study.industry}
              </p>
              <h3 className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
                <Link href={study.href} className="hover:underline focus:outline-none">
                  {study.title}
                </Link>
              </h3>
              <p className="mt-4 text-slate-600 dark:text-slate-400">{study.excerpt}</p>
              <ul className="mt-6 flex flex-wrap gap-3">
                {study.outcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  >
                    {outcome}
                  </li>
                ))}
              </ul>
              <Link
                href={study.href}
                className="mt-6 inline-flex items-center text-sm font-medium text-primary-600 dark:text-primary-400"
              >
                Read more
                <span className="ml-1">→</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-slate-200 bg-slate-50 py-16 dark:border-slate-800 dark:bg-slate-900/30">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            Interested in working together?
          </h2>
          <Link
            href="/contact"
            className="mt-4 inline-block rounded-lg bg-primary-600 px-5 py-2.5 font-medium text-white transition hover:bg-primary-700 dark:bg-primary-500 dark:hover:bg-primary-600"
          >
            Get in touch
          </Link>
        </div>
      </section>
    </>
  );
}
