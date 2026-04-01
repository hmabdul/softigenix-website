import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";

const footerLinks = {
  services: [
    { label: "AI Consulting", href: "/ai-consulting-services" },
    { label: "Generative AI", href: "/ai-solutions#generative-ai" },
    { label: "Cloud Transformation", href: "/services#cloud" },
    { label: "SAP & Enterprise", href: "/services#sap" },
    { label: "Digital Commerce", href: "/services#commerce" },
    { label: "Enterprise Automation", href: "/services#automation" },
  ],
  company: [
    { label: "About", href: "/about" },
    { label: "Case Studies", href: "/case-studies" },
    { label: "Insights", href: "/insights" },
    { label: "Contact", href: "/contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Use", href: "/terms" },
  ],
};

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-brand-deep text-brand-muted">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <BrandLogo variant="footer" />
            <p className="mt-4 max-w-xs text-sm text-slate-500">
              AI-first enterprise technology consulting. We help organizations modernize with AI, cloud, and enterprise platforms.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Services</h3>
            <ul className="mt-4 space-y-2">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-slate-500 transition hover:text-brand-glow">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Company</h3>
            <ul className="mt-4 space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-slate-500 transition hover:text-brand-glow">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Connect</h3>
            <p className="mt-4 text-sm">
              <a href="mailto:softigenix@gmail.com" className="text-slate-500 transition hover:text-brand-glow">
                softigenix@gmail.com
              </a>
            </p>
            <p className="mt-1 text-sm">
              <Link href="/contact" className="text-slate-500 transition hover:text-brand-glow">
                Contact us
              </Link>
            </p>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-sm text-slate-600">© {currentYear} Softigenix. All rights reserved.</p>
          <div className="flex gap-6">
            {footerLinks.legal.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm text-slate-600 transition hover:text-brand-glow">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
