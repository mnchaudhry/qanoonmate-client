import type { Metadata } from "next";
import AboutPage from "./_components/about-page";
import { ABOUT_COPY } from "./_content/about.copy";

const URL = "https://qanoonmate.com/about";

export const metadata: Metadata = {
  title: ABOUT_COPY.seo.title,
  description: ABOUT_COPY.seo.description,
  alternates: { canonical: URL },
  openGraph: { title: ABOUT_COPY.seo.title, description: ABOUT_COPY.seo.description, url: URL, type: "website" },
  twitter: { card: "summary_large_image", title: ABOUT_COPY.seo.title, description: ABOUT_COPY.seo.description },
};

const Page = () => <AboutPage />;

export default Page;
