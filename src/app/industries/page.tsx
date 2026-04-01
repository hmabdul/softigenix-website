import type { Metadata } from "next";
import Link from "next/link";
import { WebPageStructuredData } from "@/components/StructuredData";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Softigenix serves manufacturing, financial services, retail, healthcare, and energy with AI, cloud, SAP, and digital transformation solutions.",
  openGraph: {
    title: "Industries | Softigenix",
    description: "Industry-focused AI, cloud, and enterprise technology consulting.",
  },
};

const industries = [
  {
    title: "Manufacturing & Industrial",
    description:
      "Smart manufacturing, supply chain optimization, predictive maintenance, and ERP modernization with AI and IoT.",
    href: "/case-studies",
    icon: "🏭",
  },
  {
    title: "Financial Services",
    description:
      "Compliance, risk, customer experience, and operational efficiency with AI, cloud, and modern platforms.",
    href: "/case-studies",
    icon: "🏦",
  },
  {
    title: "Retail & Consumer",
    description:
      "Commerce modernization, personalization, inventory and demand forecasting, and unified customer data.",
    href: "/case-studies",
    icon: "🛍️",
  },
  {
    title: "Healthcare & Life Sciences",
    description:
      "Clinical and operational AI, data platforms, compliance, and digital patient and partner experiences.",
    href: "/case-studies",
    icon: "🏥",
  },
  {
    title: "Energy & Utilities",
    description:
      "Grid optimization, asset management, sustainability reporting, and digital operations.",
    href: "/case-studies",
    icon: "⚡",
  },
];

export default function IndustriesPage() {
  return (
    <>
      <WebPageStructuredData
        name="Industries | Softigenix"
        description="Industry-focused AI, cloud, and enterprise technology consulting."
        url={absoluteUrl("/industries")}
      />
      <section className="border-b border-slate-200 bg-slate-50/50 py-16 dark:border-slate-800 dark:bg-slate-900/30 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              Industries we serve
            </h1>
            <p className="mt-6 text-lg text-slate-600 dark:text-slate-400">
              We bring deep domain context and enterprise technology expertise to manufacturing, financial services, retail, healthcare, energy, and more. Every engagement is tailored to your industry and regulatory environment.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24" aria-labelledby="industries-list">
        <h2 id="industries-list" className="sr-only">
          Industries
        </h2>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry, i) => (
            <article
              key={industry.title}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-primary-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-primary-800"
            >
              <span className="text-3xl" aria-hidden>{industry.icon}</span>
              <h3 className="mt-4 text-xl font-semibold text-slate-900 dark:text-white">
                {industry.title}
              </h3>
              <p className="mt-2 text-slate-600 dark:text-slate-400">{industry.description}</p>
              <Link
                href={industry.href}
                className="mt-4 inline-flex items-center text-sm font-medium text-primary-600 dark:text-primary-400"
              >
                See case studies
                <span className="ml-1">→</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-slate-200 bg-slate-50 py-16 dark:border-slate-800 dark:bg-slate-900/30">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            Your industry, your challenges
          </h2>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            Tell us your priorities. <Link href="/contact" className="font-medium text-primary-600 dark:text-primary-400">Get in touch</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
