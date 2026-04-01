import type { Metadata } from "next";
import Link from "next/link";
import { WebPageStructuredData } from "@/components/StructuredData";
import { absoluteUrl } from "@/lib/site";
import { HeroSection } from "@/components/ui/HeroSection";
import { CTASection } from "@/components/ui/CTASection";

export const metadata: Metadata = {
  title: "Enterprise Technology Services",
  description:
    "AI Consulting, Generative AI Development, Enterprise AI Agents, Cloud Engineering, SAP S/4HANA Consulting, Digital Commerce. Softigenix enterprise technology services.",
  openGraph: {
    title: "Services | Softigenix",
    description:
      "AI Consulting, Generative AI, Cloud Engineering, SAP S/4HANA, Digital Commerce Platforms.",
  },
};

type ServiceDetail = {
  id: string;
  title: string;
  overview: string;
  challenges: string[];
  solutionApproach: string;
  technologies: string[];
  caseExample: { title: string; summary: string };
  ctaHref: string;
};

const services: ServiceDetail[] = [
  {
    id: "ai-consulting",
    title: "AI Consulting",
    overview:
      "End-to-end AI strategy: use case discovery, prioritization, roadmap design, and governance. We help you invest in AI where it matters most and scale with confidence.",
    challenges: [
      "Unclear which AI use cases will deliver the highest ROI",
      "Lack of internal AI expertise to evaluate vendors and build roadmaps",
      "Governance and risk concerns around data and ethics",
      "Difficulty moving from pilots to enterprise-wide deployment",
    ],
    solutionApproach:
      "We start with your business goals and data landscape, run structured use case discovery and prioritization, design a phased roadmap, and establish governance. Then we support implementation with our AI development and integration capabilities.",
    technologies: ["Strategy frameworks", "Use case prioritization", "Vendor evaluation", "Governance frameworks", "Roadmap design"],
    caseExample: {
      title: "Global manufacturer: AI strategy and roadmap",
      summary: "Defined a 24-month AI roadmap with prioritized use cases in supply chain, quality, and maintenance. First pilot delivered 15% efficiency gain.",
    },
    ctaHref: "/ai-consulting-services",
  },
  {
    id: "generative-ai",
    title: "Generative AI Development",
    overview:
      "Custom LLM integrations, RAG (retrieval-augmented generation), prompt engineering, and generative applications built for enterprise scale, safety, and compliance.",
    challenges: [
      "Uncertainty about which LLMs and patterns fit enterprise requirements",
      "Integrating generative AI with existing data and systems",
      "Managing hallucination, safety, and compliance",
      "Scaling from prototype to production",
    ],
    solutionApproach:
      "We design and build RAG systems, prompt pipelines, and guardrails tailored to your data and use cases. We integrate with your knowledge bases, CRM, and workflows and deploy with observability and control.",
    technologies: ["LLMs (OpenAI, Anthropic, open source)", "RAG & vector stores", "Prompt engineering", "Guardrails & safety", "APIs & integration"],
    caseExample: {
      title: "Financial services: internal knowledge assistant",
      summary: "RAG-powered assistant over policy and compliance docs. Reduced time to find answers by 60% and improved consistency.",
    },
    ctaHref: "/ai-solutions#generative-ai",
  },
  {
    id: "agents",
    title: "Enterprise AI Agents",
    overview:
      "Autonomous and assistive agents that automate workflows, support decisions, and handle customer and internal operations—with observability and guardrails.",
    challenges: [
      "Manual, repetitive workflows that don’t scale",
      "Need for 24/7 support and faster resolution",
      "Decisions that depend on multiple systems and data sources",
      "Ensuring agents stay within guardrails and are auditable",
    ],
    solutionApproach:
      "We design agent architectures (conversational, workflow, decision-support) that use tools, APIs, and your data. We implement guardrails, logging, and human-in-the-loop where needed so you can deploy safely and scale.",
    technologies: ["Conversational AI", "Tool use & orchestration", "Workflow automation", "CRM & ERP integration", "Guardrails & observability"],
    caseExample: {
      title: "Retail: customer support AI agent",
      summary: "AI chatbot integrated with commerce and CRM. 40% reduction in support cost and faster resolution for common queries.",
    },
    ctaHref: "/ai-solutions#agents",
  },
  {
    id: "cloud",
    title: "Cloud Engineering",
    overview:
      "Migration, modernization, and cloud-native architecture on AWS, Azure, and GCP. Cost optimization, security, and platform engineering so you can scale and innovate faster.",
    challenges: [
      "Legacy systems that are costly and hard to change",
      "Need to reduce time-to-market for new applications",
      "Cost and complexity of managing infrastructure",
      "Security and compliance in multi-cloud or hybrid setups",
    ],
    solutionApproach:
      "We assess your current state, design target architectures, and execute migration and modernization programs. We build platform capabilities (CI/CD, observability, security) and optimize for cost and performance.",
    technologies: ["AWS, Azure, GCP", "Kubernetes & containers", "Serverless", "Terraform & IaC", "DevSecOps"],
    caseExample: {
      title: "Energy company: cloud migration and SAP on cloud",
      summary: "Migrated core workloads to cloud and modernized data and analytics. Enabled SAP S/4HANA and AI use cases on a single platform.",
    },
    ctaHref: "/services#cloud",
  },
  {
    id: "sap",
    title: "SAP S/4HANA Consulting",
    overview:
      "SAP S/4HANA strategy, implementation, and integration with AI and cloud. We help you modernize ERP and connect it to the rest of your technology landscape.",
    challenges: [
      "Deciding when and how to move to S/4HANA",
      "Integrating SAP with cloud, AI, and data platforms",
      "Cleaning and migrating data",
      "Managing change and adoption across the business",
    ],
    solutionApproach:
      "We provide strategy, roadmap, and implementation support for S/4HANA and related modules. We integrate SAP with your data lake, AI solutions, and cloud services and ensure data quality and governance.",
    technologies: ["SAP S/4HANA", "SAP BTP", "Integration (APIs, events)", "Data migration", "Fiori & UX"],
    caseExample: {
      title: "Manufacturer: S/4HANA and integrated planning",
      summary: "Greenfield S/4HANA with integrated demand planning and analytics. Single source of truth and faster closing.",
    },
    ctaHref: "/services#sap",
  },
  {
    id: "commerce",
    title: "Digital Commerce Platforms",
    overview:
      "Headless commerce, B2B and B2C marketplaces, and platform modernization for growth, flexibility, and unified customer experiences.",
    challenges: [
      "Monolithic commerce that can’t support omnichannel or speed",
      "Separate B2B and B2C systems that increase cost and complexity",
      "Need for personalization and AI-driven experiences",
      "Integrating commerce with ERP, CRM, and data",
    ],
    solutionApproach:
      "We design and implement headless and composable commerce architectures, marketplaces, and unified experiences. We integrate with your ERP, PIM, and AI/analytics so you can launch and iterate quickly.",
    technologies: ["Headless CMS & commerce", "Commerce APIs", "Marketplaces", "PIM & catalog", "Personalization engines"],
    caseExample: {
      title: "Multi-brand retailer: headless commerce and personalization",
      summary: "Unified headless platform across brands. Higher conversion and repeat purchase with AI-driven recommendations.",
    },
    ctaHref: "/services#commerce",
  },
];

export default function ServicesPage() {
  return (
    <>
      <WebPageStructuredData
        name="Services | Softigenix"
        description="Enterprise technology services: AI Consulting, Generative AI, Cloud Engineering, SAP S/4HANA, Digital Commerce."
        url={absoluteUrl("/services")}
      />

      <HeroSection
        headline="Enterprise technology services"
        subheadline="From AI strategy to cloud and SAP, we deliver consulting and implementation that drives measurable outcomes. Every engagement is tailored to your industry, systems, and goals."
        ctaText="Talk to an Expert"
        ctaHref="/contact"
        secondaryCtaText="AI Consulting"
        secondaryCtaHref="/ai-consulting-services"
        variant="light"
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24" aria-labelledby="services-list">
        <h2 id="services-list" className="sr-only">
          Our services
        </h2>
        <div className="space-y-24">
          {services.map((service) => (
            <article
              key={service.id}
              id={service.id}
              className="scroll-mt-24 rounded-xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:p-10"
            >
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                {service.title}
              </h3>

              <div className="mt-6">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-primary-600 dark:text-primary-400">
                  Overview
                </h4>
                <p className="mt-2 text-slate-600 dark:text-slate-400">{service.overview}</p>
              </div>

              <div className="mt-8">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-primary-600 dark:text-primary-400">
                  Business challenges
                </h4>
                <ul className="mt-2 list-inside list-disc space-y-1 text-slate-600 dark:text-slate-400">
                  {service.challenges.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-primary-600 dark:text-primary-400">
                  Solution approach
                </h4>
                <p className="mt-2 text-slate-600 dark:text-slate-400">{service.solutionApproach}</p>
              </div>

              <div className="mt-8">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-primary-600 dark:text-primary-400">
                  Technologies used
                </h4>
                <p className="mt-2 text-slate-600 dark:text-slate-400">
                  {service.technologies.join(", ")}
                </p>
              </div>

              <div className="mt-8 rounded-lg bg-slate-50 p-6 dark:bg-slate-800/50">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-primary-600 dark:text-primary-400">
                  Case example
                </h4>
                <p className="mt-2 font-medium text-slate-900 dark:text-white">{service.caseExample.title}</p>
                <p className="mt-1 text-slate-600 dark:text-slate-400">{service.caseExample.summary}</p>
              </div>

              <div className="mt-8">
                <Link
                  href={service.ctaHref}
                  className="inline-flex items-center font-medium text-primary-600 dark:text-primary-400"
                >
                  {service.title} →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CTASection
        headline="Not sure where to start?"
        subtext="We can help you prioritize and build a roadmap."
        ctaText="Get in touch"
        ctaHref="/contact"
      />
    </>
  );
}
