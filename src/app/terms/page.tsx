import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Softigenix website terms of use.",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
        Terms of Use
      </h1>
      <p className="mt-4 text-slate-600 dark:text-slate-400">
        Last updated: March 2024
      </p>
      <div className="prose prose-slate mt-8 dark:prose-invert max-w-none">
        <p>
          By using the Softigenix website, you agree to these terms. The content on this site is for general information only and does not constitute professional advice.
        </p>
        <h2 className="mt-8 text-xl font-semibold text-slate-900 dark:text-white">
          Use of site
        </h2>
        <p>
          You may use this website for lawful purposes only. You may not attempt to gain unauthorized access to our systems or use the site in a way that could harm us or others.
        </p>
        <h2 className="mt-8 text-xl font-semibold text-slate-900 dark:text-white">
          Contact
        </h2>
        <p>
          For questions about these terms, contact us at{" "}
          <a href="mailto:softigenix@gmail.com" className="text-primary-600 dark:text-primary-400">
            softigenix@gmail.com
          </a>.
        </p>
      </div>
    </div>
  );
}
