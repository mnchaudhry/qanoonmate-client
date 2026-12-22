import type { ReactNode } from "react";
import { sitePageMetadata } from "@/lib/site-metadata";
import LandingPageShell from "../_components/landing-page-shell";

const PATH = "/summarizers";

export const metadata = sitePageMetadata({
  title: "AI legal summarizer for Pakistani law",
  description: "Summarize long legal documents with AI. Choose the document type, add your text, and get a short summary you can read in minutes.",
  path: PATH,
});

const SummarizersLayout = ({ children }: { children: ReactNode }) => (
  <LandingPageShell
    title="Legal AI Summarizers"
    description="Discover our AI-powered summarizers that condense complex legal documents into concise, easy-to-understand summaries. Save time and enhance your understanding of legal texts."
    crumb="Summarizers"
    path={PATH}
  >
    {children}
  </LandingPageShell>
);

export default SummarizersLayout;
