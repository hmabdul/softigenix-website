# Deploy Softigenix on Vercel

This project is a **Next.js 14** app (`next build` / Node server). Vercel detects it automatically.

## Prerequisites

- A [Vercel](https://vercel.com) account
- This repository pushed to **GitHub**, **GitLab**, or **Bitbucket** (or use the Vercel CLI with a linked project)

## One-time setup

1. **Push the repo** to your Git host (or have the project folder ready for CLI import).

2. In the Vercel dashboard, click **Add New… → Project**, import the repository, and confirm:
   - **Framework Preset:** Next.js  
   - **Build Command:** `npm run build` (default)  
   - **Output:** default (not static export)

3. **Environment variables** (Project → Settings → Environment Variables):

   | Name | Environment | Purpose |
   |------|-------------|---------|
   | `NEXT_PUBLIC_SITE_URL` | **Production** only | Your live URL, e.g. `https://www.softigenix.com` (canonical links, OG URLs, sitemap). |
   | `BLOB_READ_WRITE_TOKEN` | Production (and Preview if you want forms there) | **Required on Vercel** so contact submissions persist. Create **Vercel Blob** storage and connect it, or paste the store’s read-write token. |
   | `CONTACT_API_SECRET` | Optional | If set, `GET /api/contact` returns saved contacts when you send `Authorization: Bearer <secret>` or `x-contact-secret: <secret>`. Without Blob, GET only lists **local** JSON store (not applicable on serverless). |

   Copy from `.env.example` as a checklist. Redeploy after changing variables.

4. **Custom domain** (Settings → Domains): add `www.softigenix.com` (and apex if you use redirects). Point DNS as Vercel instructs. Keep `NEXT_PUBLIC_SITE_URL` aligned with the primary URL you want in search results.

5. **Deploy:** merge to your production branch (often `main`) or click **Deploy** in the dashboard.

## Verify after deploy

- Open `/` and a few inner pages; check the browser **Network** tab for 200s and no broken assets.
- Open `/sitemap.xml` and `/robots.txt`.
- Submit the **Contact** form once; confirm the submission appears in the **Blob** store (or your monitoring), not only in ephemeral logs.

## Local checks before shipping

```bash
npm ci
npm run typecheck
npm run lint
npm run build
```

## CLI alternative

```bash
npm i -g vercel
cd /path/to/softigenix-Website
vercel        # preview
vercel --prod # production
```

Link env vars in the dashboard or with `vercel env pull` / `vercel env add`.

## Notes

- **Contact form on Vercel:** Without `BLOB_READ_WRITE_TOKEN`, the API returns **503** on Vercel so messages are not silently dropped on ephemeral disk.
- **Preview deployments:** If `NEXT_PUBLIC_SITE_URL` is unset, metadata and sitemap use `https://<deployment>.vercel.app`, which is fine for previews.
