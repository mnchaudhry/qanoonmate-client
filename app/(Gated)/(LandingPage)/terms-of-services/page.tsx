import type { Metadata } from "next";
import SiteLegalPage from "../_components/site-kit/site-legal-page";
import { TERMS_COPY } from "./_content/terms.copy";

const URL = "https://qanoonmate.com/terms-of-services";

export const metadata: Metadata = {
  title: "Terms of service for using QanoonMate",
  description: "The terms that govern your use of QanoonMate: accounts, credits and payments, content you post, and why QanoonMate does not give legal advice.",
  alternates: { canonical: URL },
  openGraph: { title: "Terms of service for using QanoonMate", description: "The terms that govern your use of QanoonMate: accounts, credits and payments, content you post, and why QanoonMate does not give legal advice.", url: URL, type: "website" },
};

const Page = () => <SiteLegalPage {...TERMS_COPY} />;

export default Page;
