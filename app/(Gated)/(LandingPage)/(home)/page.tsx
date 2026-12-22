import { Metadata } from 'next'
import { assetUrl } from "@/lib/assets"
import { publishedBlogLinks } from "../blogs/_content/blog-posts/blog-posts.utils"
import About from "./_components/About"
// import ChatBotButton from "./_components/ChatBotButton"
import HomeAnswerDemo from "./_components/home-answer-demo"
import HomeLawyers from "./_components/home-lawyers"
import HomeLawLibrary from "./_components/home-law-library"
import HomeSummaries from "./_components/home-summaries"
import { HeroGeometric } from "./_components/HeroGeometric"
import CtaBand from "../_components/site-kit/cta-band"
import SiteBlogs from "../_components/site-kit/site-blogs"
import SiteExploreMore from "../_components/site-kit/site-explore-more"
import SiteFaq from "../_components/site-kit/site-faq"
import { toFaqStructuredData } from "../_components/site-kit/site-faq/site-faq.utils"
import SiteHowItWorks from "../_components/site-kit/site-how-it-works"
import SitePricing from "../_components/site-kit/site-pricing"
import SiteUseCases from "../_components/site-kit/site-use-cases"
import SiteZFold from "../_components/site-kit/site-z-fold"
import { HOME_BLOG_COPY, HOME_BLOG_POSTS, HOME_POPULAR_GUIDES } from "./_components/home-content/home-blog.copy"
import { HOME_FAQ_COPY, HOME_FAQ_ITEMS } from "./_components/home-content/home-faq.copy"
import { HOME_FEATURE_ROWS, HOME_FEATURES_COPY, HOME_FEATURES_FOOTER_LINK } from "./_components/home-content/home-features.copy"
import { HOME_CTA_BAND, HOME_EXPLORE_LINKS, HOME_EXPLORE_TITLE, HOME_HOW_IT_WORKS_COPY, HOME_STEPS, HOME_USE_CASES, HOME_USE_CASES_COPY } from "./_components/home-content/home-sections.copy"
import StructuredData, { organizationStructuredData, websiteStructuredData, legalServiceStructuredData } from "@/components/structured-data"

export const metadata: Metadata = {
  title: 'QanoonMate - AI-Powered Legal Platform for Pakistan',
  description: 'Get instant legal advice, connect with qualified lawyers, and access Pakistan\'s largest legal database. QanoonMate simplifies legal access with AI-driven solutions, case law research, and expert legal consultations.',
  keywords: 'legal advice Pakistan, lawyer consultation, Pakistan law, legal database, AI legal assistant, case law, legal documents, law firm Pakistan, legal tech, Islamic law, Pakistani constitution',
  openGraph: {
    title: 'QanoonMate - AI-Powered Legal Platform for Pakistan',
    description: 'Get instant legal advice, connect with qualified lawyers, and access Pakistan\'s largest legal database with AI-driven solutions.',
    type: 'website',
    url: 'https://qanoonmate.com',
    images: [
      {
        url: assetUrl("brand/og-image.jpeg"),
        width: 1200,
        height: 630,
        alt: 'QanoonMate - Legal Tech Platform for Pakistan'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'QanoonMate - AI-Powered Legal Platform for Pakistan',
    description: 'Get instant legal advice, connect with qualified lawyers, and access Pakistan\'s largest legal database.',
    images: [assetUrl("brand/og-image.jpeg")]
  }
}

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
  )
}