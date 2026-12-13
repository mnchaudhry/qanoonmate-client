import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "QanoonMate pricing: credits for legal AI in Pakistan",
  description: "Buy QanoonMate credits once and use them for legal AI answers, document summaries and lawyer consultations. Reading Pakistani law is always free.",
  alternates: { canonical: "https://qanoonmate.com/pricing" },
  openGraph: {
    title: "QanoonMate pricing: credits for legal AI in Pakistan",
    description: "Buy credits once and use them for legal AI answers, document summaries and lawyer consultations. Reading the law is free.",
    type: "website",
    url: "https://qanoonmate.com/pricing",
  },
  twitter: {
    card: "summary_large_image",
    title: "QanoonMate pricing: credits for legal AI in Pakistan",
    description: "Buy credits once and use them for legal AI answers, document summaries and lawyer consultations. Reading the law is free.",
  },
};

interface PricingLayoutProps {
  children: ReactNode;
}

export default function PricingLayout({ children }: PricingLayoutProps) {
  return children;
}
