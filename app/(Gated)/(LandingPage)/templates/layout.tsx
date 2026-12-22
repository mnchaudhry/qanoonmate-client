import type { ReactNode } from "react";
import { sitePageMetadata } from "@/lib/site-metadata";
import LandingPageShell from "../_components/landing-page-shell";

const PATH = "/templates";

export const metadata = sitePageMetadata({
  title: "Legal draft templates for Pakistan",
  description: "Browse legal drafts for Pakistan, including contracts, agreements and other templates, and search the collection by keyword.",
  path: PATH,
});

const TemplatesLayout = ({ children }: { children: ReactNode }) => (
  <LandingPageShell
    title="Legal Drafts"
    description="Explore our collection of legal drafts, including contracts, agreements, and templates, designed to simplify your legal processes."
    crumb="Templates"
    path={PATH}
  >
    {children}
  </LandingPageShell>
);

export default TemplatesLayout;
