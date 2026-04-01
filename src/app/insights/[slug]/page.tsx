import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostBySlug, getAllPostSlugs } from "@/lib/mdx";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const slugs = await getAllPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug).catch(() => null);
  if (!post) return { title: "Post not found" };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: `${post.title} | Softigenix`,
      description: post.excerpt,
    },
  };
}

export default async function InsightPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug).catch(() => null);
  if (!post) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <Link href="/insights" className="text-sm font-semibold text-sky-800 hover:text-sky-950">
        ← Insights
      </Link>
      <header className="mt-6">
        <p className="text-sm font-semibold text-sky-800">{post.category}</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">{post.title}</h1>
        <time dateTime={post.date} className="mt-4 block text-slate-500">
          {new Date(post.date).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </time>
      </header>
      <div className="prose prose-slate mt-10 max-w-none prose-headings:font-semibold prose-a:text-sky-800 prose-a:no-underline hover:prose-a:underline">
        {post.content}
      </div>
    </article>
  );
}
