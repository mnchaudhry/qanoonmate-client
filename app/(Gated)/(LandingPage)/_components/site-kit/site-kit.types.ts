import type { ReactNode } from "react";

export type SectionTone = "background" | "surface" | "dark";

export type SiteIconName = "message" | "book" | "file" | "scroll" | "user" | "scale" | "calculator" | "sparkles";

export interface SiteImage {
  src: string;
  alt: string;
}

export interface SiteLink {
  label: string;
  href: string;
}

export interface RichTextLink {
  text: string;
  href: string;
}

export type RichTextPart = string | RichTextLink;

export type RichTextValue = RichTextPart[];

export interface RichTextProps {
  value: RichTextValue;
}

export interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  tone?: SectionTone;
}

export interface SiteSectionProps {
  id?: string;
  tone?: SectionTone;
  className?: string;
  children: ReactNode;
}

export interface SiteHeroExample {
  question: string;
  paragraphs: string[];
  source: SiteLink;
}

export interface SiteHeroProps {
  breadcrumbs: SiteLink[];
  title: string;
  lead: string;
  note?: string;
  primary: SiteLink;
  secondary?: SiteLink;
  image: SiteImage;
  example?: SiteHeroExample;
}

export interface SiteZFoldRow {
  id: string;
  title: string;
  paragraphs: RichTextValue[];
  points?: RichTextValue[];
  image: SiteImage;
  label?: string;
  icon?: SiteIconName;
  link?: SiteLink;
}

export interface SiteZFoldProps {
  id?: string;
  tone?: SectionTone;
  eyebrow: string;
  title: string;
  description?: string;
  rows: SiteZFoldRow[];
  footerLink?: SiteLink;
}

export interface SiteStep {
  title: string;
  body: string;
  image: SiteImage;
}

export interface SiteHowItWorksProps {
  tone?: SectionTone;
  eyebrow: string;
  title: string;
  description?: string;
  steps: SiteStep[];
}

export interface SiteUseCase {
  title: string;
  body: string;
  image: SiteImage;
  href: string;
}

export interface SiteUseCasesProps {
  tone?: SectionTone;
  eyebrow: string;
  title: string;
  description?: string;
  items: SiteUseCase[];
  linkLabel: string;
  carousel?: boolean;
}

export interface SitePricingPlan {
  id: string;
  name: string;
  description: string;
  credits: number;
  priceUsd: number;
  popular: boolean;
  features: string[];
}

export interface SitePricingProps {
  tone?: SectionTone;
  eyebrow?: string;
  title?: string;
  description?: string;
}

export interface SitePackageCardProps {
  plan: SitePricingPlan;
  onBuy: (plan: SitePricingPlan) => void;
}

export interface SiteFaqItem {
  question: string;
  answer: string;
}

export interface SiteFaqProps {
  tone?: SectionTone;
  eyebrow?: string;
  title: string;
  description?: string;
  items: SiteFaqItem[];
}

export interface SiteFaqRowProps {
  item: SiteFaqItem;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}

export interface SiteBlogPost {
  href: string;
  topic: string;
  title: string;
  excerpt: string;
  image: SiteImage;
}

export interface SiteBlogsProps {
  tone?: SectionTone;
  eyebrow?: string;
  title: string;
  description?: string;
  posts: SiteBlogPost[];
  guides?: SiteLink[];
  showCta?: boolean;
}

export interface SiteCtaProps {
  title: string;
  body: string;
  primary: SiteLink;
  secondary?: SiteLink;
  image: SiteImage;
  analyticsSection: string;
}

export interface SiteBlogPostCardProps {
  post: SiteBlogPost;
  featured?: boolean;
}

export interface SiteExploreLink {
  title: string;
  body: string;
  href: string;
  image: SiteImage;
}

export interface SiteExploreMoreProps {
  tone?: SectionTone;
  eyebrow?: string;
  title: string;
  links: SiteExploreLink[];
}

export interface CtaBandProps {
  tone?: SectionTone;
  title: string;
  body: string;
  primary: SiteLink;
  secondary?: SiteLink;
  image: SiteImage;
  analyticsSection: string;
}
