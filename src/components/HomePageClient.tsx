"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";

const services = [
  { title: "AI Consulting", description: "Strategy and roadmap for enterprise AI adoption, use case prioritization, and governance.", href: "/ai-consulting-services", icon: "🤖" },
  { title: "Generative AI Development", description: "Custom LLM integrations, RAG systems, and generative applications built for scale.", href: "/ai-solutions#generative-ai", icon: "✨" },
  { title: "Enterprise AI Agents", description: "Autonomous agents that automate workflows, decision support, and customer operations.", href: "/ai-solutions#agents", icon: "🔄" },
  { title: "Cloud Transformation", description: "Migration, modernization, and cloud-native architecture on AWS, Azure, and GCP.", href: "/services#cloud", icon: "☁️" },
  { title: "SAP Advisory", description: "SAP S/4HANA, ERP strategy, and integration with AI and cloud ecosystems.", href: "/services#sap", icon: "📊" },
  { title: "Digital Commerce", description: "Headless commerce, marketplaces, and B2B/B2C platform modernization.", href: "/services#commerce", icon: "🛒" },
];

const industries = [
  { title: "Retail", description: "Commerce modernization, personalization, and unified customer experiences.", href: "/industries", icon: "🛍️" },
  { title: "Manufacturing", description: "Smart manufacturing, supply chain optimization, and predictive maintenance.", href: "/industries", icon: "🏭" },
  { title: "Financial Services", description: "Compliance, risk, and operational efficiency with AI and cloud.", href: "/industries", icon: "🏦" },
  { title: "Travel & Hospitality", description: "Guest experience, revenue management, and operational automation.", href: "/industries", icon: "✈️" },
  { title: "Technology", description: "Platform strategy, AI product development, and scale-ready architecture.", href: "/industries", icon: "💻" },
];

const processSteps = [
  { label: "Discover", body: "We align on goals, constraints, and stakeholders—then prioritize use cases and outcomes." },
  { label: "Design", body: "Architecture, governance, and delivery plans that fit your platforms and risk profile." },
  { label: "Deliver", body: "Hands-on implementation, integration, and enablement so teams own what ships." },
];

const valueProps = [
  { title: "Enterprise-grade AI", body: "Guardrails, security, and operating models designed for regulated and scaled environments—not demos." },
  { title: "Faster time to value", body: "Pragmatic roadmaps and incremental delivery so you see measurable impact without boiling the ocean." },
  { title: "Platform fluency", body: "Deep experience across cloud, SAP, data, and modern application stacks for cohesive transformation." },
  { title: "Partnership mindset", body: "We work alongside your teams with clear communication, documentation, and knowledge transfer." },
];

const featuredOutcomes = [
  { stat: "40%", caption: "faster planning cycles", title: "Global manufacturer", href: "/case-studies" },
  { stat: "Stronger", caption: "compliance & knowledge flow", title: "Financial services", href: "/case-studies" },
  { stat: "Unified", caption: "omnichannel commerce", title: "Retail transformation", href: "/case-studies" },
];

const caseStudies = [
  {
    title: "Global manufacturer: AI-powered supply chain planning",
    challenge: "Lengthy planning cycles and forecast inaccuracy were limiting agility.",
    solution: "Unified data platform with AI-driven demand sensing and scenario modeling.",
    technology: "Cloud data lake, ML models, SAP integration.",
    outcome: "40% faster planning cycles, improved forecast accuracy, and faster response to disruption.",
  },
  {
    title: "Financial services: Generative AI for knowledge and compliance",
    challenge: "Scattered knowledge and manual compliance checks slowed decision-making.",
    solution: "Secure RAG and generative AI for internal knowledge and compliance support.",
    technology: "LLMs, RAG, enterprise search, guardrails.",
    outcome: "Faster knowledge retrieval, consistent compliance support, and controlled rollout.",
  },
  {
    title: "Retailer: Headless commerce and personalization",
    challenge: "Legacy commerce could not support omnichannel and personalization at scale.",
    solution: "Modern headless commerce platform with AI-driven personalization.",
    technology: "Headless CMS, commerce API, recommendation engines, cloud.",
    outcome: "Unified commerce experience, higher conversion, and scalable architecture.",
  },
];

const insightThemes = [
  { label: "Enterprise AI adoption", href: "/insights" },
  { label: "Generative AI", href: "/insights" },
  { label: "SAP modernization", href: "/insights" },
  { label: "Cloud migration", href: "/insights" },
];

const fadeUp = { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.4 } };

type InsightPost = { slug: string; title: string; excerpt: string; date: string; category: string };

export function HomePageClient({ latestInsights = [] }: { latestInsights?: InsightPost[] }) {
  const displayInsights = latestInsights.length > 0 ? latestInsights.slice(0, 4) : null;

  return (
    <>
      {/* Hero — editorial headline (firm-style layout, Softigenix story) */}
      <section className="border-b border-slate-200/90 bg-gradient-to-b from-white to-[#ebebe8]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
          <motion.div
            className="mx-auto max-w-4xl text-center"
            initial="initial"
            animate="animate"
            variants={{ animate: { transition: { staggerChildren: 0.07 } } }}
          >
            <motion.p variants={fadeUp} className="section-eyebrow">
              Enterprise technology consulting
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="mt-5 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.15rem] lg:leading-[1.1]"
            >
              We help ambitious organizations achieve the extraordinary—with AI, cloud, and enterprise platforms.
            </motion.h1>
            <motion.p variants={fadeUp} className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-slate-600">
              Answer two questions: where are you today, and where must you be tomorrow? Softigenix brings structured discovery, solution
              design, and delivery so your teams ship outcomes—not slide decks.
            </motion.p>
            <motion.div variants={fadeUp} className="mt-12 flex flex-wrap items-center justify-center gap-4">
              <Link href="/contact" className="cta-bain-primary">
                Let&apos;s get to work
              </Link>
              <Link href="/services" className="cta-bain-secondary">
                View capabilities
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Featured outcomes — stat-forward story cards */}
      <section className="border-b border-slate-200/90 bg-white py-16 sm:py-20" aria-labelledby="outcomes-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            id="outcomes-heading"
            eyebrow="Client outcomes"
            title="Bold steps forward"
            subtitle="Representative impact from engagements across supply chain, financial services, and digital commerce."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {featuredOutcomes.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.08 }}
              >
                <Link
                  href={item.href}
                  className="group block h-full border border-slate-200 bg-[#fafaf8] p-8 transition hover:border-slate-400 hover:shadow-md"
                >
                  <p className="text-4xl font-bold tracking-tight text-slate-900 lg:text-5xl">{item.stat}</p>
                  <p className="mt-2 text-sm font-medium uppercase tracking-wider text-slate-500">{item.caption}</p>
                  <p className="mt-6 text-base font-semibold text-slate-900">{item.title}</p>
                  <span className="mt-4 inline-flex text-sm font-semibold text-sky-800 group-hover:underline">
                    Read story <span className="ml-1">→</span>
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
          <p className="mt-10 text-center">
            <Link href="/case-studies" className="text-sm font-semibold text-sky-800 hover:text-sky-950">
              See all client results →
            </Link>
          </p>
        </div>
      </section>

      {/* Process */}
      <section className="border-b border-slate-200/90 bg-[#ebebe8] py-16 sm:py-24" aria-labelledby="process-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            id="process-heading"
            eyebrow="How we work"
            title="From clarity to shipped outcomes"
            subtitle="A structured engagement model so executives see progress and teams stay aligned."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {processSteps.map((step, i) => (
              <motion.div
                key={step.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.08 }}
                className="card-agency text-center md:text-left"
              >
                <p className="text-sm font-semibold uppercase tracking-widest text-sky-800">{step.label}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{step.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24" aria-labelledby="services-heading">
        <SectionHeading
          id="services-heading"
          eyebrow="Capabilities"
          title="Services built for complex enterprises"
          subtitle="From AI strategy to cloud and SAP, we deliver end-to-end consulting and implementation."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <motion.article
              key={service.href}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group relative card-agency"
            >
              <span className="text-2xl" aria-hidden>
                {service.icon}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">
                <Link href={service.href} className="after:absolute after:inset-0 focus:outline-none">
                  {service.title}
                </Link>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{service.description}</p>
              <Link href={service.href} className="mt-5 inline-flex items-center text-sm font-semibold text-sky-800 hover:text-sky-950">
                Learn more <span className="ml-1">→</span>
              </Link>
            </motion.article>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link href="/services" className="text-sm font-semibold text-sky-800 hover:text-sky-950">
            View all services →
          </Link>
        </div>
      </section>

      {/* AI — contrast band */}
      <section className="border-y border-slate-800 bg-slate-900 py-16 text-white sm:py-24" aria-labelledby="ai-innovation-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            id="ai-innovation-heading"
            eyebrow="AI & automation"
            title="Deploy AI safely. Scale across the enterprise."
            subtitle="Strategy, governance, and implementation—so you can adopt generative AI, intelligent automation, and AI agents with confidence."
            invert
          />
          <div className="mt-10 text-center">
            <Link href="/ai-consulting" className="inline-flex items-center text-sm font-bold uppercase tracking-[0.12em] text-sky-300 hover:text-white">
              AI consulting <span className="ml-2">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Softigenix */}
      <section className="border-b border-slate-200/90 bg-white py-16 sm:py-24" aria-labelledby="why-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            id="why-heading"
            eyebrow="Why partner with us"
            title="Outcomes you can operationalize"
            subtitle="Durable systems, clear ownership, and measurable impact."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {valueProps.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.06 }}
                className="card-agency"
              >
                <h3 className="text-lg font-semibold text-slate-900">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{v.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="bg-[#f0f0ec] py-16 sm:py-24" aria-labelledby="industries-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            id="industries-heading"
            eyebrow="Industries"
            title="Where we deliver impact"
            subtitle="Tailored playbooks for retail, manufacturing, financial services, travel & hospitality, and technology."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry, i) => (
              <motion.article
                key={industry.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="card-agency"
              >
                <span className="text-2xl" aria-hidden>
                  {industry.icon}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-slate-900">{industry.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{industry.description}</p>
                <Link href={industry.href} className="mt-5 inline-flex items-center text-sm font-semibold text-sky-800 hover:text-sky-950">
                  Learn more <span className="ml-1">→</span>
                </Link>
              </motion.article>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link href="/industries" className="text-sm font-semibold text-sky-800 hover:text-sky-950">
              View all industries →
            </Link>
          </div>
        </div>
      </section>

      {/* Case studies */}
      <section className="border-t border-slate-200/90 bg-white py-16 sm:py-24" aria-labelledby="case-studies-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            id="case-studies-heading"
            eyebrow="Work"
            title="Deeper dives"
            subtitle="Challenge, architecture, technology, and business results—in one view."
          />
          <div className="mt-14 space-y-8">
            {caseStudies.map((study) => (
              <motion.article
                key={study.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="card-agency-lg"
              >
                <h3 className="text-xl font-bold text-slate-900">{study.title}</h3>
                <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-sky-800">Client challenge</dt>
                    <dd className="mt-1 text-sm text-slate-600">{study.challenge}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-sky-800">Solution architecture</dt>
                    <dd className="mt-1 text-sm text-slate-600">{study.solution}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-sky-800">Technology used</dt>
                    <dd className="mt-1 text-sm text-slate-600">{study.technology}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-sky-800">Business outcome</dt>
                    <dd className="mt-1 text-sm text-slate-600">{study.outcome}</dd>
                  </div>
                </dl>
                <Link href="/case-studies" className="mt-6 inline-flex items-center text-sm font-semibold text-sky-800 hover:text-sky-950">
                  Read full case study <span className="ml-1">→</span>
                </Link>
              </motion.article>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link href="/case-studies" className="text-sm font-semibold text-sky-800 hover:text-sky-950">
              View all case studies →
            </Link>
          </div>
        </div>
      </section>

      {/* Insights */}
      <section className="border-t border-slate-200/90 bg-[#f4f4f2] py-16 sm:py-24" aria-labelledby="insights-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            id="insights-heading"
            eyebrow="Insights"
            title="Our latest thinking"
            subtitle="Enterprise AI, generative AI, SAP modernization, and cloud migration."
          />
          {displayInsights && displayInsights.length > 0 ? (
            <div className="mt-14 grid gap-6 sm:grid-cols-2">
              {displayInsights.map((post, i) => (
                <motion.article
                  key={post.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  className="card-agency"
                >
                  <p className="text-sm font-semibold text-sky-800">{post.category}</p>
                  <time dateTime={post.date} className="mt-1 block text-sm text-slate-500">
                    {new Date(post.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
                  </time>
                  <h3 className="mt-3 text-lg font-semibold text-slate-900">
                    <Link href={`/insights/${post.slug}`} className="hover:underline focus:outline-none">
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{post.excerpt}</p>
                  <Link
                    href={`/insights/${post.slug}`}
                    className="mt-5 inline-flex items-center text-sm font-semibold text-sky-800 hover:text-sky-950"
                  >
                    Read more <span className="ml-1">→</span>
                  </Link>
                </motion.article>
              ))}
            </div>
          ) : (
            <div className="mt-14 flex flex-wrap justify-center gap-3">
              {insightThemes.map((theme) => (
                <Link
                  key={theme.label}
                  href={theme.href}
                  className="rounded-sm border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-800 transition hover:border-slate-900"
                >
                  {theme.label}
                </Link>
              ))}
            </div>
          )}
          <div className="mt-12 text-center">
            <Link href="/insights" className="text-sm font-semibold text-sky-800 hover:text-sky-950">
              View all insights →
            </Link>
          </div>
        </div>
      </section>

      {/* Twin CTAs — firm-style dual paths */}
      <section className="border-t border-slate-200/90 bg-white">
        <div className="mx-auto grid max-w-7xl md:grid-cols-2">
          <Link
            href="/contact"
            className="group flex flex-col justify-center border-b border-slate-200 bg-slate-900 px-8 py-16 text-white transition hover:bg-slate-950 md:border-b-0 md:border-r md:py-24 lg:px-14"
          >
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">What can we help you achieve?</h2>
            <p className="mt-4 max-w-md text-slate-300">Start a conversation about AI, cloud, SAP, or full-stack modernization.</p>
            <span className="mt-8 inline-flex text-xs font-bold uppercase tracking-[0.14em] text-sky-300 group-hover:text-white">
              Contact us →
            </span>
          </Link>
          <Link
            href="/insights"
            className="group flex flex-col justify-center bg-[#ebebe8] px-8 py-16 text-slate-900 transition hover:bg-[#e0e0dc] md:py-24 lg:px-14"
          >
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Stay ahead of what&apos;s next</h2>
            <p className="mt-4 max-w-md text-slate-600">Read practical guidance on enterprise AI, cloud, and platform strategy.</p>
            <span className="mt-8 inline-flex text-xs font-bold uppercase tracking-[0.14em] text-sky-900 group-hover:underline">
              Explore insights →
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}
