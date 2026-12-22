import { SITE_ORIGIN } from "@/lib/site-metadata.constants";
import { publishedBlogLinks } from "@/app/(Gated)/(LandingPage)/blogs/_content/blog-posts/blog-posts.utils";
import StructuredData from "@/components/structured-data";
import SiteBlogs from "../site-blogs";
import SiteCta from "../site-cta";
import SiteExploreMore from "../site-explore-more";
import SiteFaq from "../site-faq";
import SiteHero from "../site-hero";
import SiteHowItWorks from "../site-how-it-works";
import SitePricing from "../site-pricing";
import SiteUseCases from "../site-use-cases";
import SiteZFold from "../site-z-fold";
import type { FeaturePageContent } from "./feature-page.types";
import { featurePageStructuredData } from "./feature-page.utils";

const FeaturePage = ({ page }: { page: FeaturePageContent }) => {
  const baseUrl = SITE_ORIGIN;
  const [faqData, breadcrumbData] = featurePageStructuredData(page, baseUrl);

  return (
    <>
      <StructuredData data={faqData} />
      <StructuredData data={breadcrumbData} />
      <SiteHero {...page.hero} />
      <SiteZFold id={page.sectionId} tone="background" {...page.zFold} rows={page.rows} />
      <SiteHowItWorks tone="background" {...page.howItWorks} steps={page.steps} />
      <SiteUseCases carousel tone="background" {...page.useCases} items={page.useCaseItems} />
      <SiteCta {...page.cta} analyticsSection={page.analyticsSection} />
      <SitePricing tone="background" {...page.pricing} />
      <SiteFaq tone="background" {...page.faq} items={page.faqItems} />
      <SiteBlogs tone="background" {...page.blog} posts={publishedBlogLinks(page.posts)} showCta={false} />
      <SiteExploreMore tone="background" title={page.exploreTitle} links={page.explore} />
    </>
  );
};

export default FeaturePage;
