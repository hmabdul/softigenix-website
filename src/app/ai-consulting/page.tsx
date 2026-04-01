import type { Metadata } from "next";
import Link from "next/link";
import { WebPageStructuredData, FAQStructuredData } from "@/components/StructuredData";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "AI Consulting",
  description:
    "Enterprise AI consulting: strategy, use case discovery, roadmap, governance, and implementation. Softigenix helps organizations adopt AI with confidence and scale.",
  openGraph: {
    title: "AI Consulting | Softigenix",
    description: "Strategy, roadmap, and implementation for enterprise AI adoption.",
  },
};

const faqItems = [
  {
    q: "What is AI consulting?",
    a: "AI consulting helps organizations plan, prioritize, and implement AI initiatives. It includes use case discovery, strategy and roadmap design, governance and ethics, vendor evaluation, and implementation support—so you invest in AI where it delivers the highest impact.",
  },
  {
    q: "How does Softigenix approach AI strategy?",
    a: "We start with your business goals and existing systems. We identify high-value use cases, assess data and technical readiness, design a phased roadmap, and align with governance and risk. Then we support implementation with our AI development and integration capabilities.",
  },
  {
    q: "Do you build custom AI solutions?",
    a: "Yes. We build custom generative AI applications, RAG systems, and enterprise AI agents. Our work is integrated with your platforms (SAP, cloud, CRM, etc.) and built for scale, security, and compliance.",
  },
];

const offerings = [
  { title: "Use case discovery & prioritization", desc: "Identify and rank AI opportunities by impact and feasibility." },
  { title: "AI strategy & roadmap", desc: "Phased plans aligned with business goals and technical readiness." },
  { title: "Governance & ethics", desc: "Policies, risk frameworks, and responsible AI practices." },
  { title: "Implementation support", desc: "Hands-on build with generative AI, agents, and integrations." },
];

export default function AIConsultingPage() {
  return (
    <>
      <WebPageStructuredData
        name="AI Consulting | Softigenix"
        description="Enterprise AI consulting: strategy, roadmap, governance, and implementation for AI adoption."
        url={absoluteUrl("/ai-consulting")}
      />
      <FAQStructuredData items={faqItems} />

      <section className="border-b border-slate-200 bg-slate-50/50 py-16 dark:border-slate-800 dark:bg-slate-900/30 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              AI Consulting
            </h1>
            <p className="mt-6 text-lg text-slate-600 dark:text-slate-400">
              We help organizations adopt AI with confidence. From strategy and use case discovery to roadmap design, governance, and implementation—we partner with you to prioritize, build, and scale AI where it matters most.
            </p>
            <div className="mt-8">
              <Link
                href="/contact"
                className="inline-flex items-center rounded-lg bg-primary-600 px-5 py-2.5 font-medium text-white transition hover:bg-primary-700 dark:bg-primary-500 dark:hover:bg-primary-600"
              >
                Start a conversation
                <span className="ml-1">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24" aria-labelledby="offerings-heading">
        <h2 id="offerings-heading" className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
          What we offer
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {offerings.map((item, i) => (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <h3 className="font-semibold text-slate-900 dark:text-white">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-slate-200 bg-slate-50 py-16 dark:border-slate-800 dark:bg-slate-900/30">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            Frequently asked questions
          </h2>
          <dl className="mt-8 space-y-8">
            {faqItems.map((item) => (
              <div key={item.q}>
                <dt className="text-lg font-medium text-slate-900 dark:text-white">{item.q}</dt>
                <dd className="mt-2 text-slate-600 dark:text-slate-400">{item.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-primary-600 px-6 py-12 text-center dark:bg-primary-700 sm:px-12">
          <h2 className="text-xl font-bold text-white sm:text-2xl">
            Ready to define your AI strategy?
          </h2>
          <Link
            href="/contact"
            className="mt-6 inline-block rounded-lg bg-white px-5 py-2.5 font-medium text-primary-600 transition hover:bg-primary-50 dark:bg-primary-900 dark:text-white"
          >
            Get in touch
          </Link>
        </div>
      </section>
    </>
  );
}
