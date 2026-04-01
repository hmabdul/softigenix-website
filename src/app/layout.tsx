import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { getSiteUrl } from "@/lib/site";

const siteUrl = getSiteUrl();

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0f172a",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Softigenix | AI-First Enterprise Technology Consulting",
    template: "%s | Softigenix",
  },
  description:
    "Softigenix is an AI-first enterprise technology consulting firm. We help organizations modernize systems using AI, cloud, SAP, and enterprise platforms. AI Consulting, Generative AI, Enterprise AI Agents, Cloud Transformation.",
  keywords: [
    "AI consulting",
    "enterprise AI",
    "generative AI",
    "cloud transformation",
    "SAP consulting",
    "enterprise technology",
    "digital transformation",
    "AI agents",
    "enterprise automation",
  ],
  authors: [{ name: "Softigenix", url: siteUrl }],
  creator: "Softigenix",
  publisher: "Softigenix",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Softigenix",
    title: "Softigenix | AI-First Enterprise Technology Consulting",
    description:
      "AI-first enterprise technology consulting. Modernize with AI, cloud, and enterprise platforms.",
    images: [
      {
        url: "/softigenix-logo-dark.jpg",
        width: 427,
        height: 399,
        alt: "Softigenix Technologies — Innovating tomorrow's world",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Softigenix | AI-First Enterprise Technology Consulting",
    description: "AI-first enterprise technology consulting.",
    images: ["/softigenix-logo-dark.jpg"],
  },
  alternates: {
    canonical: siteUrl,
  },
  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link rel="icon" href="/softigenix-icon.svg" type="image/svg+xml" />
        <link rel="icon" href="/softigenix-logo-dark.jpg" type="image/jpeg" />
        <link rel="apple-touch-icon" href="/softigenix-logo-dark.jpg" />
      </head>
      <body className="min-h-screen flex flex-col antialiased bg-[#f4f4f2] text-slate-900">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
