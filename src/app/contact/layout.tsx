import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Softigenix for AI consulting, cloud transformation, and enterprise technology. We respond within one business day.",
  openGraph: {
    title: "Contact | Softigenix",
    description: "Get in touch for AI, cloud, and enterprise technology consulting.",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
