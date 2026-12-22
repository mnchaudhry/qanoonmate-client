import { SITE_ORIGIN } from "@/lib/site-metadata.constants";
import { publishedBlogLinks } from "@/app/(Gated)/(LandingPage)/blogs/_content/blog-posts/blog-posts.utils";
import StructuredData from "@/components/structured-data";
import SiteBlogs from "../site-blogs";
import SiteCta from "../site-cta";
import SiteExploreMore from "../site-explore-more";
import SiteFaq from "../site-faq";
import SiteHowItWorks from "../site-how-it-works";
import SitePricing from "../site-pricing";
import SiteUseCases from "../site-use-cases";
import SiteZFold from "../site-z-fold";
import ActChapters from "./act-chapters";
import ActHero from "./act-hero";
import ActKeySections from "./act-key-sections";
import type { ActPageContent } from "./act-page.types";
import { actPageStructuredData } from "./act-page.utils";

const ActPage = ({ page }: { page: ActPageContent }) => {
  const baseUrl = SITE_ORIGIN;

  return (
    <>
      {actPageStructuredData(page, baseUrl).map((data) => (
        <StructuredData key={data["@type"]} data={data} />
      ))}
      <ActHero {...page.hero} />
      <ActKeySections tone="background" {...page.keySections} />
      <ActChapters tone="background" {...page.chapters} />
      <SiteZFold id={page.slug} tone="background" {...page.zFold} rows={page.rows} />
      <SiteHowItWorks tone="background" {...page.howItWorks} steps={page.steps} />
      <SiteUseCases tone="background" {...page.useCases} items={page.useCaseItems} />
      <SiteCta {...page.cta} analyticsSection={page.analyticsSection} />
      <SitePricing tone="background" {...page.pricing} />
      <SiteFaq tone="background" {...page.faq} items={page.faqItems} />
      <SiteBlogs tone="background" {...page.blog} posts={publishedBlogLinks(page.posts)} showCta={false} />
      <SiteExploreMore tone="background" title={page.exploreTitle} links={page.explore} />
    </>
  );
};

export default ActPage;
