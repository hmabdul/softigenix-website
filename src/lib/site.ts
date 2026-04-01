/**
 * Canonical origin for metadata, sitemap, robots, and JSON-LD.
 *
 * Vercel: set `NEXT_PUBLIC_SITE_URL` on the Production environment to your
 * live domain (e.g. https://www.softigenix.com). Preview deployments can omit
 * it and will use `VERCEL_URL` when present.
 */
export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "");
  if (explicit) return explicit;

  const vercel = process.env.VERCEL_URL?.replace(/^https?:\/\//, "");
  if (vercel) return `https://${vercel}`;

  if (process.env.NODE_ENV === "development") {
    return "http://localhost:3000";
  }

  return "https://www.softigenix.com";
}

/** Absolute URL for a path (leading slash required). */
export function absoluteUrl(path: string): string {
  const base = getSiteUrl();
  if (!path || path === "/") return base;
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${base}${p}`;
}
