import type { ReactNode } from "react";
import { sitePageMetadata } from "@/lib/site-metadata";
import SiteBreadcrumbSchema from "../_components/site-kit/site-breadcrumb-schema";

const PATH = "/pricing";

export const metadata = sitePageMetadata({
  title: "QanoonMate pricing: credits for legal AI in Pakistan",
  description: "Buy QanoonMate credits once and use them for legal AI answers, document summaries and lawyer consultations. Reading Pakistani law is always free.",
  path: PATH,
});

const PricingLayout = ({ children }: { children: ReactNode }) => (
  <>
    <SiteBreadcrumbSchema trail={[{ name: "Pricing", path: PATH }]} />
    {children}
  </>
);

export default PricingLayout;
