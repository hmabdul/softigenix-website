import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site";
import { getAllPostSlugs } from "@/lib/mdx";

const STATIC_PATHS = [
  "",
  "/about",
  "/ai-consulting",
  "/ai-consulting-services",
  "/ai-solutions",
  "/case-studies",
  "/contact",
  "/industries",
  "/insights",
  "/privacy",
  "/services",
  "/terms",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = getSiteUrl();
  const staticEntries: MetadataRoute.Sitemap = STATIC_PATHS.map((path) => ({
    url: path === "" ? base : `${base}${path}`,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const slugs = await getAllPostSlugs();
  const insights: MetadataRoute.Sitemap = slugs.map((slug) => ({
    url: `${base}/insights/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.65,
  }));

  return [...staticEntries, ...insights];
}
