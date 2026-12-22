import type { ReactNode } from "react";
import { sitePageMetadata } from "@/lib/site-metadata";
import LandingPageShell from "../_components/landing-page-shell";

const PATH = "/legal-dictionary";

export const metadata = sitePageMetadata({
  title: "Legal dictionary: Pakistani law terms explained",
  description: "Look up legal terms used in Pakistani law. Browse the dictionary by letter or category and read the definition of each term.",
  path: PATH,
});

const LegalDictionaryLayout = ({ children }: { children: ReactNode }) => (
  <LandingPageShell title="Legal Dictionary" description="Explore our comprehensive legal dictionary to understand key legal terms and concepts." crumb="Legal dictionary" path={PATH}>
    {children}
  </LandingPageShell>
);

export default LegalDictionaryLayout;
