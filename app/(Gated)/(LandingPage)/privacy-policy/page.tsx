import type { Metadata } from "next";
import SiteLegalPage from "../_components/site-kit/site-legal-page";
import { PRIVACY_COPY } from "./_content/privacy.copy";

const URL = "https://qanoonmate.com/privacy-policy";

export const metadata: Metadata = {
  title: "QanoonMate privacy policy: how we use your data",
  description: "How QanoonMate collects, uses and protects your personal data, who we share it with, and how to ask for a copy or deletion of your data.",
  alternates: { canonical: URL },
  openGraph: { title: "QanoonMate privacy policy: how we use your data", description: "How QanoonMate collects, uses and protects your personal data, who we share it with, and how to ask for a copy or deletion of your data.", url: URL, type: "website" },
};

const Page = () => <SiteLegalPage {...PRIVACY_COPY} />;

export default Page;
