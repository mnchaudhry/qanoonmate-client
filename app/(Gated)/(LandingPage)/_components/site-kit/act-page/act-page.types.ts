import type * as Site from "../site-kit.types";

export interface ActFact {
  label: string;
  value: string;
}

export interface ActHeroProps {
  breadcrumbs: Site.SiteLink[];
  badge: string;
  title: string;
  lead: string;
  note?: string;
  primary: Site.SiteLink;
  secondary?: Site.SiteLink;
  quickLinksLabel: string;
  quickLinks: Site.SiteLink[];
  image: Site.SiteImage;
  facts: ActFact[];
}

export interface ActKeySection {
  number: string;
  title: string;
  summary: string;
  punishment?: string;
  chapter: string;
  href: string;
}

export interface ActKeySectionsProps {
  tone?: Site.SectionTone;
  eyebrow: string;
  title: string;
  description?: string;
  sections: ActKeySection[];
  linkLabel: string;
  askCard: { title: string; body: string; link: Site.SiteLink };
}

export interface ActChapter {
  number: string;
  title: string;
  range: string;
  keySections?: Site.SiteLink[];
}

export interface ActChaptersProps {
  tone?: Site.SectionTone;
  eyebrow: string;
  title: string;
  description?: string;
  chapters: ActChapter[];
  footnote?: Site.RichTextValue;
}

export interface ActLegislation {
  name: string;
  alternateName: string;
  identifier: string;
  datePassed: string;
}

export interface ActPageContent {
  slug: string;
  path: string;
  title: string;
  description: string;
  analyticsSection: string;
  legislation: ActLegislation;
  hero: ActHeroProps;
  keySections: Omit<ActKeySectionsProps, "tone">;
  chapters: Omit<ActChaptersProps, "tone">;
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
