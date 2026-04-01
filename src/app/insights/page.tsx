import type { Metadata } from "next";
import { WebPageStructuredData } from "@/components/StructuredData";
import { absoluteUrl } from "@/lib/site";
import { getAllPostsMeta } from "@/lib/mdx";
import { InsightsList } from "@/components/InsightsList";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Insights on enterprise AI, generative AI, cloud transformation, SAP, and digital commerce. Softigenix blog and thought leadership.",
  openGraph: {
    title: "Insights | Softigenix",
    description: "Thought leadership on AI, cloud, and enterprise technology.",
  },
};

export default async function InsightsPage() {
  const posts = await getAllPostsMeta();

  return (
    <>
      <WebPageStructuredData
        name="Insights | Softigenix"
        description="Thought leadership on enterprise AI, cloud, and digital transformation."
        url={absoluteUrl("/insights")}
      />
      <section className="border-b border-slate-200 bg-slate-50/50 py-16 dark:border-slate-800 dark:bg-slate-900/30 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              Insights
            </h1>
            <p className="mt-6 text-lg text-slate-600 dark:text-slate-400">
              Perspectives on enterprise AI, generative AI, cloud, SAP, and digital transformation. Practical guidance and thought leadership from the Softigenix team.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24" aria-labelledby="posts-list">
        <h2 id="posts-list" className="sr-only">
          Blog posts
        </h2>
        <InsightsList posts={posts} />
      </section>
    </>
  );
}
