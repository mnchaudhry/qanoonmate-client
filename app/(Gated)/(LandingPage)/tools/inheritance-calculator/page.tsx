import type { Metadata } from "next";
import InheritancePage from "./_components/inheritance-page";
import { assetUrl } from "@/lib/assets";

const TITLE = "Inheritance calculator Pakistan";
const DESCRIPTION = "Estimate Hanafi inheritance shares for a spouse, children and parents. Enter the net estate after debts. The figure is a general estimate for a simple family.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/tools/inheritance-calculator" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/tools/inheritance-calculator",
    type: "website",
    images: [{ url: assetUrl("home/cta-court.webp"), alt: "Lawyers walking up the marble steps of a high court in the morning" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [assetUrl("home/cta-court.webp")] },
};

const Page = () => <InheritancePage />;

export default Page;
