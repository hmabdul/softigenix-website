import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Softigenix privacy policy and data handling practices.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
        Privacy Policy
      </h1>
      <p className="mt-4 text-slate-600 dark:text-slate-400">
        Last updated: March 2024
      </p>
      <div className="prose prose-slate mt-8 dark:prose-invert max-w-none">
        <p>
          Softigenix (“we”, “our”) respects your privacy. This policy describes how we collect, use, and protect information when you use our website or contact us.
        </p>
        <h2 className="mt-8 text-xl font-semibold text-slate-900 dark:text-white">
          Information we collect
        </h2>
        <p>
          We may collect information you provide when contacting us (e.g. name, email, company, message) and usage data such as IP address and browser type when you visit our site.
        </p>
        <h2 className="mt-8 text-xl font-semibold text-slate-900 dark:text-white">
          How we use it
        </h2>
        <p>
          We use this information to respond to inquiries, improve our services, and communicate with you about our offerings where you have consented.
        </p>
        <h2 className="mt-8 text-xl font-semibold text-slate-900 dark:text-white">
          Contact
        </h2>
        <p>
          For privacy-related questions, contact us at{" "}
          <a href="mailto:softigenix@gmail.com" className="text-primary-600 dark:text-primary-400">
            softigenix@gmail.com
          </a>.
        </p>
      </div>
    </div>
  );
}
