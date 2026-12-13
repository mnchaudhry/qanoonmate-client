import type { Metadata } from "next";
import { Suspense } from "react";
import ActsHub from "./_components/acts-hub";
import { ACTS_HUB_COPY } from "./_content/acts-hub.copy";

const URL = "https://qanoonmate.com/acts";

export const metadata: Metadata = {
  title: ACTS_HUB_COPY.seo.title,
  description: ACTS_HUB_COPY.seo.description,
  alternates: { canonical: URL },
  openGraph: { title: ACTS_HUB_COPY.seo.title, description: ACTS_HUB_COPY.seo.description, url: URL, type: "website" },
  twitter: { card: "summary_large_image", title: ACTS_HUB_COPY.seo.title, description: ACTS_HUB_COPY.seo.description },
};

const ActsPage = () => (
  <Suspense>
    <ActsHub />
  </Suspense>
);

export default ActsPage;
