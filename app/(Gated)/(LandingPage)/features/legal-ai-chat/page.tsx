import type { Metadata } from "next";
import StructuredData from "@/components/structured-data";
import CtaBand from "../../_components/site-kit/cta-band";
import SiteBlogs from "../../_components/site-kit/site-blogs";
import SiteExploreMore from "../../_components/site-kit/site-explore-more";
import SiteFaq from "../../_components/site-kit/site-faq";
import { toFaqStructuredData } from "../../_components/site-kit/site-faq/site-faq.utils";
import SiteHero from "../../_components/site-kit/site-hero";
import SiteHowItWorks from "../../_components/site-kit/site-how-it-works";
import SitePricing from "../../_components/site-kit/site-pricing";
import SiteUseCases from "../../_components/site-kit/site-use-cases";
import SiteZFold from "../../_components/site-kit/site-z-fold";
import { LEGAL_AI_CHAT } from "./_components/legal-ai-chat-content/legal-ai-chat.copy";

const HERO_IMAGE = { url: LEGAL_AI_CHAT.hero.image.src, width: 1280, height: 720, alt: LEGAL_AI_CHAT.hero.image.alt };

export const metadata: Metadata = {
  title: LEGAL_AI_CHAT.title,
  description: LEGAL_AI_CHAT.description,
  alternates: { canonical: LEGAL_AI_CHAT.path },
  openGraph: { title: LEGAL_AI_CHAT.title, description: LEGAL_AI_CHAT.description, url: LEGAL_AI_CHAT.path, type: "website", images: [HERO_IMAGE] },
  twitter: { card: "summary_large_image", title: LEGAL_AI_CHAT.title, description: LEGAL_AI_CHAT.description, images: [HERO_IMAGE.url] },
};

const LegalAiChatPage = () => {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://qanoonmate.com";

  return (
    <>
      <StructuredData data={toFaqStructuredData(LEGAL_AI_CHAT.faqItems)} />
      <StructuredData
        data={{
          "@type": "BreadcrumbList",
          itemListElement: LEGAL_AI_CHAT.hero.breadcrumbs.map((crumb, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: crumb.label,
            item: crumb.href === "/" ? baseUrl : `${baseUrl}${crumb.href}`,
          })),
        }}
      />
      <SiteHero {...LEGAL_AI_CHAT.hero} />
      <SiteZFold id="legal-ai-chat" tone="background" {...LEGAL_AI_CHAT.zFold} rows={LEGAL_AI_CHAT.rows} />
      <SiteHowItWorks tone="background" {...LEGAL_AI_CHAT.howItWorks} steps={LEGAL_AI_CHAT.steps} />
      <SiteUseCases tone="background" {...LEGAL_AI_CHAT.useCases} items={LEGAL_AI_CHAT.useCaseItems} />
      <CtaBand tone="background" {...LEGAL_AI_CHAT.cta} analyticsSection="legal_ai_chat_cta" />
      <SitePricing tone="background" {...LEGAL_AI_CHAT.pricing} />
      <SiteFaq tone="background" {...LEGAL_AI_CHAT.faq} items={LEGAL_AI_CHAT.faqItems} />
      <SiteBlogs tone="background" {...LEGAL_AI_CHAT.blog} posts={LEGAL_AI_CHAT.posts} guides={LEGAL_AI_CHAT.guides} />
      <SiteExploreMore tone="background" title={LEGAL_AI_CHAT.exploreTitle} links={LEGAL_AI_CHAT.explore} />
    </>
  );
};

export default LegalAiChatPage;
