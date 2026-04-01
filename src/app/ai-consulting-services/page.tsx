import type { Metadata } from "next";
import Link from "next/link";
import { WebPageStructuredData, FAQStructuredData } from "@/components/StructuredData";
import { absoluteUrl } from "@/lib/site";
import { HeroSection } from "@/components/ui/HeroSection";
import { FAQSection, type FAQItem } from "@/components/ui/FAQSection";
import { CTASection } from "@/components/ui/CTASection";
import { CaseStudyCard } from "@/components/ui/CaseStudyCard";

export const metadata: Metadata = {
  title: "Enterprise AI Consulting Services",
  description:
    "Softigenix helps organizations design, build, and scale AI solutions that transform operations and unlock new growth. AI strategy, generative AI, enterprise AI agents, and responsible AI governance.",
  openGraph: {
    title: "Enterprise AI Consulting Services | Softigenix",
    description: "Design, build, and scale AI solutions. Book an AI strategy session.",
  },
};

const problems = [
  { title: "Fragmented data", desc: "Data silos across systems prevent a single view and block AI from delivering full value." },
  { title: "Slow automation", desc: "Manual processes and legacy tools delay scaling automation and intelligent workflows." },
  { title: "Lack of AI expertise", desc: "Internal teams lack the experience to evaluate, build, and govern AI safely." },
  { title: "Scaling AI across departments", desc: "Pilots stay isolated; moving from proof-of-concept to enterprise-wide AI is difficult." },
];

const solutions = [
  { title: "AI Strategy & Roadmap", href: "/ai-consulting", desc: "Use case discovery, prioritization, and phased roadmaps aligned with business goals." },
  { title: "Generative AI Applications", href: "/ai-solutions#generative-ai", desc: "LLM integration, RAG, and generative apps built for enterprise scale and safety." },
  { title: "Enterprise AI Agents", href: "/ai-solutions#agents", desc: "Autonomous and assistive agents for workflows, support, and operations." },
  { title: "AI Automation", href: "/services#automation", desc: "Intelligent automation, RPA, and process mining across operations." },
  { title: "AI Data Platforms", href: "/ai-solutions", desc: "Data foundations and pipelines that make AI reliable and scalable." },
  { title: "Responsible AI Governance", href: "/ai-consulting", desc: "Policies, guardrails, and ethics so AI is deployed with trust and compliance." },
];

const useCases = [
  { title: "Customer Support AI Agents", desc: "Conversational AI integrated with CRM and knowledge bases to resolve issues and deflect volume." },
  { title: "AI Knowledge Assistants", desc: "RAG-powered assistants that surface the right information across documents and systems." },
  { title: "Supply Chain Forecasting", desc: "Demand sensing, inventory optimization, and scenario modeling with ML and AI." },
  { title: "Intelligent Document Processing", desc: "Extract, classify, and route documents at scale with AI and automation." },
  { title: "AI-powered commerce personalization", desc: "Recommendations, search, and experiences tailored to each customer in real time." },
];

const processSteps = [
  { label: "Discover", desc: "Use case discovery, data readiness, and opportunity prioritization." },
  { label: "AI Strategy", desc: "Roadmap, governance, and vendor evaluation." },
  { label: "Prototype", desc: "Rapid pilots and proof-of-concept with measurable outcomes." },
  { label: "Deploy", desc: "Production deployment, integration, and change management." },
  { label: "Scale", desc: "Expand across departments and use cases with repeatable patterns." },
];

const faqItemsForSchema = [
  { q: "What does an AI consulting company do?", a: "An AI consulting company helps organizations plan, prioritize, and implement AI initiatives. This includes use case discovery, strategy and roadmap design, governance and ethics, technology selection, and implementation—so you invest in AI where it delivers the highest impact and scale safely." },
  { q: "How long does AI implementation take?", a: "Timeline depends on scope: strategy and roadmap can take 4–8 weeks; pilots and proof-of-concept typically 8–16 weeks; full production deployment often 3–6 months or more. Softigenix works in phases so you see value early and scale incrementally." },
  { q: "What industries benefit from AI consulting?", a: "Industries that benefit include retail, manufacturing, financial services, travel and hospitality, technology, healthcare, and energy. Any sector with data, processes, and customer or operational complexity can benefit from AI strategy and implementation." },
  { q: "How much does AI consulting cost?", a: "Costs vary by engagement: strategy and roadmap projects, pilots, and full implementations are scoped separately. Softigenix provides transparent proposals based on your goals and scope. Contact us for a tailored discussion." },
];

const faqItems: FAQItem[] = faqItemsForSchema.map(({ q, a }) => ({ question: q, answer: a }));

export default function AIConsultingServicesPage() {
  return (
    <>
      <WebPageStructuredData
        name="Enterprise AI Consulting Services | Softigenix"
        description="Softigenix helps organizations design, build, and scale AI solutions that transform operations and unlock new growth."
        url={absoluteUrl("/ai-consulting-services")}
      />
      <FAQStructuredData items={faqItemsForSchema} />

      <HeroSection
        headline="Enterprise AI Consulting Services"
        subheadline="Softigenix helps organizations design, build, and scale AI solutions that transform operations and unlock new growth."
        ctaText="Book AI Strategy Session"
        ctaHref="/contact"
        variant="gradient"
      />

      {/* Problem Section */}
      <section className="border-t border-slate-200 bg-slate-50 py-16 dark:border-slate-800 dark:bg-slate-900/30 sm:py-24" aria-labelledby="challenges-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="challenges-heading" className="text-center text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Challenges companies face
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-slate-600 dark:text-slate-400">
            Before AI can deliver value at scale, organizations often hit these barriers.
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {problems.map((p) => (
              <div
                key={p.title}
                className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <h3 className="font-semibold text-slate-900 dark:text-white">{p.title}</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24" aria-labelledby="solutions-heading">
        <h2 id="solutions-heading" className="text-center text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          How Softigenix helps
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-slate-600 dark:text-slate-400">
          From strategy to deployment and governance, we cover the full AI lifecycle.
        </p>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map((s) => (
            <div
              key={s.title}
              className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <h3 className="font-semibold text-slate-900 dark:text-white">
                <Link href={s.href} className="hover:text-primary-600 dark:hover:text-primary-400">{s.title}</Link>
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{s.desc}</p>
              <Link href={s.href} className="mt-4 inline-flex items-center text-sm font-medium text-primary-600 dark:text-primary-400">
                Learn more <span className="ml-1">→</span>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Use Cases */}
      <section className="border-t border-slate-200 bg-slate-50 py-16 dark:border-slate-800 dark:bg-slate-900/30 sm:py-24" aria-labelledby="use-cases-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="use-cases-heading" className="text-center text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Use cases
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-slate-600 dark:text-slate-400">
            Examples of how we help clients deploy AI across the enterprise.
          </p>
          <ul className="mt-12 space-y-4">
            {useCases.map((uc) => (
              <li
                key={uc.title}
                className="flex flex-col gap-1 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900"
              >
                <span className="font-medium text-slate-900 dark:text-white">{uc.title}</span>
                <span className="text-sm text-slate-600 dark:text-slate-400">{uc.desc}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Process Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24" aria-labelledby="process-heading">
        <h2 id="process-heading" className="text-center text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          Our consulting methodology
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-slate-600 dark:text-slate-400">
          Discover → AI Strategy → Prototype → Deploy → Scale
        </p>
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          {processSteps.map((step, i) => (
            <div
              key={step.label}
              className="flex flex-col items-center rounded-xl border border-slate-200 bg-white p-6 text-center dark:border-slate-800 dark:bg-slate-900 min-w-[140px]"
            >
              <span className="text-2xl font-bold text-primary-600 dark:text-primary-400">{i + 1}</span>
              <span className="mt-2 font-semibold text-slate-900 dark:text-white">{step.label}</span>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Case Study Example */}
      <section className="border-t border-slate-200 bg-slate-50 py-16 dark:border-slate-800 dark:bg-slate-900/30 sm:py-24" aria-labelledby="case-study-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="case-study-heading" className="text-center text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Case study example
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-slate-600 dark:text-slate-400">
            Retail AI chatbot: from challenge to outcome.
          </p>
          <div className="mt-12 max-w-4xl mx-auto">
            <CaseStudyCard
              title="Retail AI chatbot"
              challenge="Customer support costs were too high and response times were inconsistent."
              solution="AI conversational assistant integrated with the commerce platform and knowledge base."
              technology="Conversational AI, NLP, CRM and commerce APIs, guardrails."
              outcome="40% reduction in support cost and faster resolution for customers."
              href="/case-studies"
              linkText="View more case studies"
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <FAQSection items={faqItems} heading="Frequently asked questions" id="faq" />
      </section>

      {/* CTA */}
      <CTASection
        headline="Start Your AI Transformation"
        subtext="Schedule an AI consultation and let us help you prioritize, build, and scale."
        ctaText="Schedule AI Consultation"
        ctaHref="/contact"
      />
    </>
  );
}
