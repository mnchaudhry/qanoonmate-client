import { sitePageMetadata } from "@/lib/site-metadata";
import SiteBreadcrumbSchema from "../_components/site-kit/site-breadcrumb-schema";
import GuidesHub from "./_components/guides-hub";
import { GUIDES_HUB_COPY } from "./_content/guides-hub.copy";

const PATH = "/guides";

export const metadata = sitePageMetadata({ title: GUIDES_HUB_COPY.seo.title, description: GUIDES_HUB_COPY.seo.description, path: PATH });

const GuidesPage = () => (
  <>
    <SiteBreadcrumbSchema trail={[{ name: "Guides", path: PATH }]} />
    <GuidesHub />
  </>
);

export default GuidesPage;
