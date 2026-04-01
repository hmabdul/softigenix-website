"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const fadeUp = { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.4 } };

type HeroSectionProps = {
  headline: string;
  subheadline: string;
  ctaText: string;
  ctaHref: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
  variant?: "light" | "dark" | "gradient";
  className?: string;
};

export function HeroSection({
  headline,
  subheadline,
  ctaText,
  ctaHref,
  secondaryCtaText,
  secondaryCtaHref,
  variant = "gradient",
  className = "",
}: HeroSectionProps) {
  const isDark = variant === "dark";
  const isGradient = variant === "gradient";

  return (
    <section
      className={
        isDark
          ? `bg-slate-900 py-20 text-white sm:py-28 ${className}`
          : isGradient
            ? `border-b border-slate-200/80 bg-gradient-to-b from-white to-[#ebebe8] py-20 sm:py-28 ${className}`
            : `bg-[#ebebe8] py-20 sm:py-28 ${className}`
      }
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="mx-auto max-w-4xl text-center"
          initial="initial"
          animate="animate"
          variants={{ animate: { transition: { staggerChildren: 0.08 } } }}
        >
          <motion.h1
            variants={fadeUp}
            className={
              isDark
                ? "text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
                : "text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]"
            }
          >
            {headline}
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className={
              isDark
                ? "mx-auto mt-6 max-w-2xl text-lg text-slate-300"
                : "mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-600"
            }
          >
            {subheadline}
          </motion.p>
          <motion.div variants={fadeUp} className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link href={ctaHref} className="cta-bain-primary">
              {ctaText}
            </Link>
            {secondaryCtaText && secondaryCtaHref && (
              <Link href={secondaryCtaHref} className="cta-bain-secondary">
                {secondaryCtaText}
              </Link>
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
