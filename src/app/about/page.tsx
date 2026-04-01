import type { Metadata } from "next";
import Link from "next/link";
import { WebPageStructuredData } from "@/components/StructuredData";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Softigenix is an AI-first enterprise technology consulting firm. We help organizations modernize with AI, cloud, SAP, and enterprise platforms. Learn about our mission and approach.",
  openGraph: {
    title: "About | Softigenix",
    description: "AI-first enterprise technology consulting. Our mission and approach.",
  },
};

const values = [
  { title: "AI-first", description: "We lead with AI strategy and capability in every engagement." },
  { title: "Enterprise-ready", description: "Security, compliance, and integration are non-negotiable." },
  { title: "Outcome-driven", description: "We tie our work to measurable business impact." },
  { title: "Partnership", description: "We build long-term relationships and transfer knowledge." },
];

export default function AboutPage() {
  return (
    <>
      <WebPageStructuredData
        name="About | Softigenix"
        description="Softigenix is an AI-first enterprise technology consulting firm."
        url={absoluteUrl("/about")}
      />
      <section className="border-b border-slate-200 bg-slate-50/50 py-16 dark:border-slate-800 dark:bg-slate-900/30 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              About Softigenix
            </h1>
            <p className="mt-6 text-lg text-slate-600 dark:text-slate-400">
              We are an AI-first enterprise technology consulting firm. We help organizations modernize their systems and processes using AI, cloud, and enterprise platforms—with a focus on strategy, build, scale, and trust.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              Our mission
            </h2>
            <p className="mt-4 text-slate-600 dark:text-slate-400">
              To empower enterprises to harness AI and modern technology with confidence. We combine deep domain expertise with cutting-edge capabilities in generative AI, cloud, and enterprise systems—delivering outcomes that drive growth, efficiency, and competitive advantage.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              Our approach
            </h2>
            <p className="mt-4 text-slate-600 dark:text-slate-400">
              We start with your business goals and existing technology landscape. From there, we prioritize use cases, design roadmaps, and deliver implementation—whether that’s AI strategy, generative AI development, cloud transformation, or SAP and enterprise systems. We work as an extension of your team, with transparency and measurable results.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-slate-50 py-16 dark:border-slate-800 dark:bg-slate-900/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            What we stand for
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, i) => (
              <div
                key={value.title}
                className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <h3 className="font-semibold text-slate-900 dark:text-white">{value.title}</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-primary-600 px-6 py-12 text-center dark:bg-primary-700 sm:px-12">
          <h2 className="text-xl font-bold text-white sm:text-2xl">
            Let’s work together
          </h2>
          <p className="mx-auto mt-4 max-w-md text-primary-100">
            Whether you’re exploring AI, cloud, or enterprise systems—we’re here to help.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-block rounded-lg bg-white px-5 py-2.5 font-medium text-primary-600 transition hover:bg-primary-50 dark:bg-primary-900 dark:text-white"
          >
            Contact us
          </Link>
        </div>
      </section>
    </>
  );
}
