import StructuredData, { legalServiceStructuredData, organizationStructuredData, websiteStructuredData } from "@/components/structured-data";
import { sitePageMetadata } from "@/lib/site-metadata";
import CtaBand from "../_components/site-kit/cta-band";
import SiteBlogs from "../_components/site-kit/site-blogs";
import SiteExploreMore from "../_components/site-kit/site-explore-more";
import SiteFaq from "../_components/site-kit/site-faq";
import { toFaqStructuredData } from "../_components/site-kit/site-faq/site-faq.utils";
import SiteHowItWorks from "../_components/site-kit/site-how-it-works";
import SitePricing from "../_components/site-kit/site-pricing";
import SiteUseCases from "../_components/site-kit/site-use-cases";
import SiteZFold from "../_components/site-kit/site-z-fold";
import { publishedBlogLinks } from "../blogs/_content/blog-posts/blog-posts.utils";
import About from "./_components/About";
import { HeroGeometric } from "./_components/HeroGeometric";
// import ChatBotButton from "./_components/ChatBotButton"
import HomeAnswerDemo from "./_components/home-answer-demo";
import { HOME_BLOG_COPY, HOME_BLOG_POSTS, HOME_POPULAR_GUIDES } from "./_components/home-content/home-blog.copy";
import { HOME_FAQ_COPY, HOME_FAQ_ITEMS } from "./_components/home-content/home-faq.copy";
import { HOME_FEATURE_ROWS, HOME_FEATURES_COPY, HOME_FEATURES_FOOTER_LINK } from "./_components/home-content/home-features.copy";
import { HOME_CTA_BAND, HOME_EXPLORE_LINKS, HOME_EXPLORE_TITLE, HOME_HOW_IT_WORKS_COPY, HOME_STEPS, HOME_USE_CASES, HOME_USE_CASES_COPY } from "./_components/home-content/home-sections.copy";
import HomeLawLibrary from "./_components/home-law-library";
import HomeLawyers from "./_components/home-lawyers";
import HomeSummaries from "./_components/home-summaries";

export const metadata = sitePageMetadata({
  title: "QanoonMate - AI-Powered Legal Platform for Pakistan",
  description: "Ask legal questions, search Pakistani acts and case law, and connect with qualified lawyers. QanoonMate makes Pakistani law easier to reach with AI.",
  path: "/",
});

export default function Home() {
  // Pulse beam

  return (
    <>
      {/* Structured Data for SEO */}
      <StructuredData data={organizationStructuredData} />
      <StructuredData data={websiteStructuredData} />
      <StructuredData data={legalServiceStructuredData} />

      <main className="flex-1">
        <HeroGeometric />
        <About />
        <SiteZFold id="core-features" tone="surface" {...HOME_FEATURES_COPY} rows={HOME_FEATURE_ROWS} footerLink={HOME_FEATURES_FOOTER_LINK} />
        <SiteHowItWorks tone="background" {...HOME_HOW_IT_WORKS_COPY} steps={HOME_STEPS} />
        <HomeAnswerDemo />
        <HomeLawLibrary />
        <HomeSummaries />
        <SiteUseCases tone="background" {...HOME_USE_CASES_COPY} items={HOME_USE_CASES} />
        <HomeLawyers />
        <CtaBand tone="background" {...HOME_CTA_BAND} analyticsSection="home_cta_band" />
        <SitePricing tone="surface" />
        <SiteBlogs tone="background" {...HOME_BLOG_COPY} posts={publishedBlogLinks(HOME_BLOG_POSTS)} guides={HOME_POPULAR_GUIDES} />
        <StructuredData data={toFaqStructuredData(HOME_FAQ_ITEMS)} />
        <SiteFaq tone="surface" {...HOME_FAQ_COPY} items={HOME_FAQ_ITEMS} />
        <SiteExploreMore tone="background" title={HOME_EXPLORE_TITLE} links={HOME_EXPLORE_LINKS} />
        {/* <ChatBotButton /> */}
      </main>
    </>
  );
}
