import type { Metadata } from "next";
import ToolsHub from "./_components/tools-hub";
import { TOOLS_HUB_COPY } from "./_content/tools-hub.copy";

const URL = "https://qanoonmate.com/tools";

export const metadata: Metadata = {
  title: TOOLS_HUB_COPY.seo.title,
  description: TOOLS_HUB_COPY.seo.description,
  alternates: { canonical: URL },
  openGraph: { title: TOOLS_HUB_COPY.seo.title, description: TOOLS_HUB_COPY.seo.description, url: URL, type: "website" },
  twitter: { card: "summary_large_image", title: TOOLS_HUB_COPY.seo.title, description: TOOLS_HUB_COPY.seo.description },
};

const ToolsPage = () => <ToolsHub />;

export default ToolsPage;
