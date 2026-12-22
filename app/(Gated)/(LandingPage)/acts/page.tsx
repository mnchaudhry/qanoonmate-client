import { sitePageMetadata } from "@/lib/site-metadata";
import SiteBreadcrumbSchema from "../_components/site-kit/site-breadcrumb-schema";
import ActsHub from "./_components/acts-hub";
import { ACTS_HUB_COPY } from "./_content/acts-hub.copy";

const PATH = "/acts";

export const metadata = sitePageMetadata({ title: ACTS_HUB_COPY.seo.title, description: ACTS_HUB_COPY.seo.description, path: PATH });

const ActsPage = () => (
  <>
    <SiteBreadcrumbSchema trail={[{ name: "Acts", path: PATH }]} />
    <ActsHub />
  </>
);

export default ActsPage;
