import { sitePageMetadata } from "@/lib/site-metadata";
import SiteBreadcrumbSchema from "../_components/site-kit/site-breadcrumb-schema";
import SiteLegalPage from "../_components/site-kit/site-legal-page";
import { PRIVACY_COPY } from "./_content/privacy.copy";

const PATH = "/privacy-policy";

export const metadata = sitePageMetadata({
  title: "QanoonMate privacy policy: how we use your data",
  description: "How QanoonMate collects, uses and protects your personal data, who we share it with, and how to ask for a copy or deletion of your data.",
  path: PATH,
});

const Page = () => (
  <>
    <SiteBreadcrumbSchema trail={[{ name: "Privacy policy", path: PATH }]} />
    <SiteLegalPage {...PRIVACY_COPY} />
  </>
);

export default Page;
