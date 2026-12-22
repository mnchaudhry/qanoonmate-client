import type { ReactNode } from "react";
import { sitePageMetadata } from "@/lib/site-metadata";
import LandingPageShell from "../_components/landing-page-shell";

const PATH = "/case-laws";

export const metadata = sitePageMetadata({
  title: "Pakistan case laws: search court judgments",
  description: "Browse and search Pakistani case laws and court judgments by keyword and year, and open any judgment to read it on QanoonMate.",
  path: PATH,
});

const CaseLawsLayout = ({ children }: { children: ReactNode }) => (
  <LandingPageShell title="Pakistan Case Laws" description="Explore the legal framework of Pakistan with our comprehensive collection of case laws and judgments." crumb="Case laws" path={PATH}>
    {children}
  </LandingPageShell>
);

export default CaseLawsLayout;
