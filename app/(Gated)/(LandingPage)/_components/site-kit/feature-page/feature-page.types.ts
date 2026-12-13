import type * as Site from "../site-kit.types";

export interface FeaturePageContent {
  slug: string;
  path: string;
  title: string;
  description: string;
  sectionId: string;
  analyticsSection: string;
  hero: Site.SiteHeroProps;
  zFold: Omit<Site.SiteZFoldProps, "id" | "tone" | "rows">;
  rows: Site.SiteZFoldRow[];
  howItWorks: Omit<Site.SiteHowItWorksProps, "tone" | "steps">;
  steps: Site.SiteStep[];
  useCases: Omit<Site.SiteUseCasesProps, "tone" | "items" | "carousel">;
  useCaseItems: Site.SiteUseCase[];
  cta: Omit<Site.SiteCtaProps, "analyticsSection">;
  pricing: Omit<Site.SitePricingProps, "tone">;
  faq: Omit<Site.SiteFaqProps, "tone" | "items">;
  faqItems: Site.SiteFaqItem[];
  blog: { title: string; description?: string };
  posts: Site.SiteBlogPost[];
  exploreTitle: string;
  explore: Site.SiteExploreLink[];
}
