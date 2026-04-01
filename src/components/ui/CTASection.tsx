"use client";

import Link from "next/link";

type CTASectionProps = {
  headline: string;
  subtext?: string;
  ctaText: string;
  ctaHref: string;
  className?: string;
};

export function CTASection({ headline, subtext, ctaText, ctaHref, className = "" }: CTASectionProps) {
  return (
    <section className={`mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24 ${className}`}>
      <div className="border border-slate-200 bg-slate-900 px-6 py-16 text-center sm:px-12 sm:py-20">
        <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">{headline}</h2>
        {subtext && <p className="mx-auto mt-4 max-w-xl text-slate-300">{subtext}</p>}
        <Link
          href={ctaHref}
          className="mt-8 inline-flex border-2 border-white bg-white px-8 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-slate-900 transition hover:bg-transparent hover:text-white"
        >
          {ctaText}
        </Link>
      </div>
    </section>
  );
}
