import { sitePageMetadata } from "@/lib/site-metadata";
import SiteBreadcrumbSchema from "../_components/site-kit/site-breadcrumb-schema";
import SiteLegalPage from "../_components/site-kit/site-legal-page";
import { TERMS_COPY } from "./_content/terms.copy";

const PATH = "/terms-of-services";

export const metadata = sitePageMetadata({
  title: "Terms of service for using QanoonMate",
  description: "The terms that govern your use of QanoonMate: accounts, credits and payments, content you post, and why QanoonMate does not give legal advice.",
  path: PATH,
});

const Page = () => (
  <>
    <SiteBreadcrumbSchema trail={[{ name: "Terms of service", path: PATH }]} />
    <SiteLegalPage {...TERMS_COPY} />
  </>
);

export default Page;
