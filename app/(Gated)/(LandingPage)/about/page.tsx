import { sitePageMetadata } from "@/lib/site-metadata";
import SiteBreadcrumbSchema from "../_components/site-kit/site-breadcrumb-schema";
import AboutPage from "./_components/about-page";
import { ABOUT_COPY } from "./_content/about.copy";

const PATH = "/about";

export const metadata = sitePageMetadata({ title: ABOUT_COPY.seo.title, description: ABOUT_COPY.seo.description, path: PATH });

const Page = () => (
  <>
    <SiteBreadcrumbSchema trail={[{ name: "About", path: PATH }]} />
    <AboutPage />
  </>
);

export default Page;
