import { sitePageMetadata } from "@/lib/site-metadata";
import SiteBreadcrumbSchema from "../_components/site-kit/site-breadcrumb-schema";
import ToolsHub from "./_components/tools-hub";
import { TOOLS_HUB_COPY } from "./_content/tools-hub.copy";

const PATH = "/tools";

export const metadata = sitePageMetadata({ title: TOOLS_HUB_COPY.seo.title, description: TOOLS_HUB_COPY.seo.description, path: PATH });

const ToolsPage = () => (
  <>
    <SiteBreadcrumbSchema trail={[{ name: "Tools", path: PATH }]} />
    <ToolsHub />
  </>
);

export default ToolsPage;
