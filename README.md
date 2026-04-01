# Softigenix Website

A modern consulting website for **Softigenix**—an AI-first enterprise technology consulting firm. Built with Next.js 14, React, Tailwind CSS, and Framer Motion.

## Tech Stack

- **Next.js 14** (App Router)
- **React 18**
- **Tailwind CSS**
- **Framer Motion** (animations)
- **MDX** (blog/insights via `next-mdx-remote` + `content/insights/`)
- **TypeScript**

## Features

- **SEO**: Metadata, Open Graph, Twitter cards, canonical URLs, JSON-LD (Organization, WebPage, FAQ)
- **AEO / GEO**: Clear definitional content and structured data for answer engines and AI search
- **Responsive**: Mobile-first layout with a sticky header and mobile menu
- **Accessible**: Semantic HTML, ARIA labels, focus styles

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home (hero, services overview, AI innovation, industries, case studies, insights, CTA) |
| `/services` | Detailed service sections (AI Consulting, Generative AI, AI Agents, Cloud Engineering, SAP S/4HANA, Digital Commerce) |
| `/ai-solutions` | AI Strategy, Generative AI Apps, AI Agents, AI Automation, AI Knowledge Systems, Responsible AI |
| `/ai-consulting-services` | **High-conversion AI consulting landing** (hero, problems, solutions, use cases, process, case study, FAQ, CTA) |
| `/ai-consulting` | AI Consulting overview with FAQ |
| `/industries` | Industries we serve |
| `/case-studies` | Case studies (challenge, solution, technology, outcome) |
| `/insights` | Blog/insights index (MDX-driven) |
| `/insights/[slug]` | Single insight post (MDX or static fallback) |
| `/about` | About Softigenix |
| `/contact` | Contact form |
| `/privacy` | Privacy policy |
| `/terms` | Terms of use |

## Reusable Components

- **Navbar** (`Header`) – Sticky navigation with mobile menu
- **HeroSection** – Headline, subheadline, primary/secondary CTAs (gradient/light/dark)
- **ServiceCard** – Service title, description, link
- **IndustryCard** – Industry card with icon and link
- **CaseStudyCard** – Challenge, solution, technology, outcome
- **BlogCard** – Insight post card (title, excerpt, category, date)
- **FAQSection** – FAQ list (optional FAQ schema via `FAQStructuredData`)
- **CTASection** – Headline, subtext, CTA button
- **Footer** – Links, company info, legal

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Adding Blog Posts (MDX)

1. Create a file in `content/insights/` with a `.mdx` extension, e.g. `my-post.mdx`.
2. Add frontmatter:

```yaml
---
title: "Your post title"
excerpt: "Short description"
date: "2024-03-01"
category: "AI"
---
```

3. Write content in MDX (Markdown + JSX). The post will appear on `/insights` and at `/insights/my-post`.

Slugs without an MDX file can still be defined in `src/lib/mdx.ts` as static fallbacks (title, excerpt, “coming soon” content).

## Contact form storage (prod-ready)

Submissions are stored as JSON documents. Storage backend is chosen automatically:

| Environment | Storage | When |
|-------------|---------|------|
| **Local / self-hosted** | **[Lowdb](https://github.com/typicode/lowdb)** (SleekDB-style JSON store) in `data/contacts.json` | No `BLOB_READ_WRITE_TOKEN`. Single JSON file with a `contacts` array. Works on dev, VPS, Railway, Render. |
| **Vercel (serverless)** | [Vercel Blob](https://vercel.com/docs/storage/vercel-blob) at `contacts/YYYY/MM/DD/{id}.json` | Set `BLOB_READ_WRITE_TOKEN`. Prefer a private Blob store in Vercel if your plan supports it. |

- **Lowdb** (default): Same idea as SleekDB—flat-file, schema-free, JSON documents. Data lives in `data/contacts.json` under a `contacts` array. The `data/` directory is in `.gitignore`.
- **Vercel Blob**: Create a **private** store in Vercel (Storage → Blob → Create store → Private). Connect it to your project; the API uses the token when present.

### Where to see saved data (Lowdb)

| How | Where |
|-----|--------|
| **File** | Open `data/contacts.json` in your project root. Structure: `{ "contacts": [ { "id", "name", "email", "company?", "message", "createdAt" }, ... ] }`. |
| **API** | With dev server running, open **http://localhost:3000/api/contact** in the browser (GET). Returns `{ "contacts": [...], "count": N }`. Only works when using Lowdb (no `BLOB_READ_WRITE_TOKEN`). In **production**, GET is protected (see below). |

### Validating in production

1. **Confirm submissions are saved**
   - Submit the contact form on the live site. On success you get `{ "success": true, "id": "<uuid>" }` (the front-end shows the thank-you message).
   - If you get a 500 or error message, check server logs and that storage is configured (e.g. `BLOB_READ_WRITE_TOKEN` on Vercel, or writable `data/` for Lowdb on a VPS).

2. **View saved contacts in production (Lowdb only)**
   - Set env var **`CONTACT_API_SECRET`** in your production environment (e.g. Vercel → Project → Settings → Environment Variables). Use a long random string (e.g. `openssl rand -hex 32`).
   - Call the API with that secret:
     ```bash
     curl -H "Authorization: Bearer YOUR_CONTACT_API_SECRET" https://your-domain.com/api/contact
     ```
     or
     ```bash
     curl -H "x-contact-secret: YOUR_CONTACT_API_SECRET" https://your-domain.com/api/contact
     ```
   - Response: `{ "contacts": [...], "count": N }`. Without the secret, GET returns 401 in production.

3. **View saved contacts (Vercel Blob)**
   - Vercel dashboard → your project → **Storage** → **Blob**. Browse the store; files are under `contacts/YYYY/MM/DD/<id>.json`.
   - Or use the Vercel Blob SDK in a protected admin route to list/read blobs.

4. **Self-hosted (VPS / Railway / Render)**
   - If using Lowdb, SSH into the server and run `cat data/contacts.json`, or use the protected GET above with `CONTACT_API_SECRET` set.

## Environment

| Variable | Purpose |
|----------|---------|
| `metadataBase` | Set in `src/app/layout.tsx` to your production URL for OG and canonical links. |
| `BLOB_READ_WRITE_TOKEN` | **Production (Vercel):** contact form storage in Vercel Blob. |
| `CONTACT_API_SECRET` | **Optional.** If set, GET `/api/contact` in production requires `Authorization: Bearer <secret>` or `x-contact-secret: <secret>` to list contacts. Use a strong random value. |

- Set `metadataBase` in `src/app/layout.tsx` to your production URL. Replace `softigenix@gmail.com` and any placeholder content as needed if you use a different contact address.

## License

Proprietary – Softigenix.
