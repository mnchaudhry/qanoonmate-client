import type { Metadata } from "next";
import GratuityPage from "./_components/gratuity-page";
import { assetUrl } from "@/lib/assets";

const TITLE = "Gratuity calculator Pakistan";
const DESCRIPTION = "Estimate gratuity at thirty days' wages for each completed year, counting a part of a year over six months. Check the standing orders that cover the job.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/tools/gratuity-calculator" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/tools/gratuity-calculator",
    type: "website",
    images: [{ url: assetUrl("home/blog-gratuity.webp"), alt: "A factory worker shaking hands with a woman who is handing him an envelope" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [assetUrl("home/blog-gratuity.webp")] },
};

const Page = () => <GratuityPage />;

export default Page;
