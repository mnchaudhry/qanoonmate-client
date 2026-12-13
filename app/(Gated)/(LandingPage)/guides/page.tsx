import type { Metadata } from "next";
import GuidesHub from "./_components/guides-hub";
import { GUIDES_HUB_COPY } from "./_content/guides-hub.copy";

const URL = "https://qanoonmate.com/guides";

export const metadata: Metadata = {
  title: GUIDES_HUB_COPY.seo.title,
  description: GUIDES_HUB_COPY.seo.description,
  alternates: { canonical: URL },
  openGraph: { title: GUIDES_HUB_COPY.seo.title, description: GUIDES_HUB_COPY.seo.description, url: URL, type: "website" },
  twitter: { card: "summary_large_image", title: GUIDES_HUB_COPY.seo.title, description: GUIDES_HUB_COPY.seo.description },
};

const GuidesPage = () => <GuidesHub />;

export default GuidesPage;
