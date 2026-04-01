import type { Metadata } from "next";
import Link from "next/link";
import { WebPageStructuredData } from "@/components/StructuredData";
import { absoluteUrl } from "@/lib/site";
import { HeroSection } from "@/components/ui/HeroSection";
import { CTASection } from "@/components/ui/CTASection";

export const metadata: Metadata = {
  title: "AI Solutions",
  description:
    "Enterprise AI solutions: AI Strategy, Generative AI Apps, AI Agents, AI Automation, AI Knowledge Systems, and Responsible AI. Built for scale, security, and governance. Softigenix.",
  openGraph: {
    title: "AI Solutions | Softigenix",
    description: "AI Strategy, Generative AI, AI Agents, AI Automation, Knowledge Systems, Responsible AI.",
  },
};

const sections = [
  {
    id: "ai-strategy",
    title: "AI Strategy",
    description:
      "Use case discovery, prioritization, and roadmap design. We help you invest in AI where it delivers the highest impact and align with governance and risk. From workshops to phased roadmaps and vendor evaluation.",
    capabilities: ["Use case discovery", "Prioritization", "Governance & ethics", "Vendor evaluation", "Roadmap design"],
    href: "/ai-consulting-services",
  },
  {
    id: "generative-ai",
    title: "Generative AI Apps",
    description:
      "Custom LLM integrations, retrieval-augmented generation (RAG), prompt engineering, and generative applications. We build for enterprise scale, safety, and compliance. Integrate with your data and systems.",
    capabilities: ["LLM integration & fine-tuning", "RAG & knowledge bases", "Prompt engineering", "Guardrails & safety", "APIs & integration"],
    href: "/ai-consulting-services",
  },
  {
    id: "agents",
    title: "AI Agents",
    description:
      "Autonomous and assistive agents that automate workflows, support decisions, and handle customer and internal operations. With observability, guardrails, and human-in-the-loop where needed.",
    capabilities: ["Workflow automation", "Decision support", "Customer operations", "Tool use & orchestration", "Conversational AI"],
    href: "/ai-consulting-services",
  },
  {
    id: "automation",
    title: "AI Automation",
    description:
      "Intelligent automation that combines RPA, process mining, and AI to streamline operations. From document processing to workflow orchestration and exception handling.",
    capabilities: ["Process mining", "RPA & workflow", "Document AI", "Exception handling", "Integration with ERP/CRM"],
    href: "/services#automation",
  },
  {
    id: "knowledge-systems",
    title: "AI Knowledge Systems",
    description:
      "Data foundations and AI-ready data platforms. Unified access to structured and unstructured data, semantic search, and knowledge graphs so AI can deliver accurate, traceable answers.",
    capabilities: ["Data pipelines", "Vector stores & search", "Knowledge graphs", "Semantic layer", "Governance & lineage"],
    href: "/ai-consulting-services",
  },
  {
    id: "responsible-ai",
    title: "Responsible AI",
    description:
      "Governance, ethics, and risk management for AI. Policies, guardrails, monitoring, and audit trails so you deploy AI with trust and compliance. We align with emerging regulations and best practices.",
    capabilities: ["AI governance frameworks", "Bias & fairness", "Explainability", "Monitoring & audit", "Policy design"],
    href: "/ai-consulting",
  },
];

export default function AISolutionsPage() {
  return (
    <>
      <WebPageStructuredData
        name="AI Solutions | Softigenix"
        description="Enterprise AI solutions: AI Strategy, Generative AI Apps, AI Agents, AI Automation, AI Knowledge Systems, Responsible AI."
        url={absoluteUrl("/ai-solutions")}
      />

      <HeroSection
        headline="AI solutions for the enterprise"
        subheadline="We design and build AI solutions that integrate with your systems, scale with your business, and meet enterprise requirements for security, compliance, and governance."
        ctaText="Book AI Strategy Session"
        ctaHref="/contact"
        secondaryCtaText="AI Consulting Services"
        secondaryCtaHref="/ai-consulting-services"
        variant="gradient"
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24" aria-labelledby="solutions-heading">
        <h2 id="solutions-heading" className="sr-only">
          AI solution areas
        </h2>
        <div className="space-y-24">
          {sections.map((section) => (
            <article
              key={section.id}
              id={section.id}
              className="scroll-mt-24 rounded-xl border border-slate-200 bg-white p-8 dark:border-slate-800 dark:bg-slate-900 lg:p-10"
            >
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                {section.title}
              </h3>
              <p className="mt-4 text-slate-600 dark:text-slate-400">{section.description}</p>
              <ul className="mt-6 space-y-2">
                {section.capabilities.map((cap) => (
                  <li key={cap} className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                    <span className="h-2 w-2 rounded-full bg-primary-500" aria-hidden />
                    {cap}
                  </li>
                ))}
              </ul>
              <Link
                href={section.href}
                className="mt-6 inline-flex items-center font-medium text-primary-600 dark:text-primary-400"
              >
                Learn more <span className="ml-1">→</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <CTASection
        headline="Ready to build with AI?"
        subtext="From strategy to implementation, we’re here to help. Start with a discovery conversation."
        ctaText="Schedule AI Consultation"
        ctaHref="/contact"
      />
    </>
  );
}
