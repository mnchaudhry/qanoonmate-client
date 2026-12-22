import type { Metadata } from "next";
import { siteTitle } from "@/lib/site-metadata";
import { BAIL_GUIDE } from "./bail.copy";
import { COMPANY_REGISTRATION_GUIDE } from "./company-registration.copy";
import { DIVORCE_KHULA_GUIDE } from "./divorce-and-khula.copy";
import { E_STAMP_GUIDE } from "./e-stamp-paper.copy";
import type { GuideContent } from "./guides.types";
import { INHERITANCE_GUIDE } from "./inheritance.copy";
import { LABOUR_LAWS_GUIDE } from "./labour-laws.copy";
import { MINIMUM_WAGE_GUIDE } from "./minimum-wage.copy";
import { NIKAH_NAMA_GUIDE } from "./nikah-nama.copy";
import { NTN_GUIDE } from "./ntn-registration.copy";
import { PROPERTY_TRANSFER_GUIDE } from "./property-transfer.copy";
import { SUCCESSION_CERTIFICATE_GUIDE } from "./succession-certificate.copy";

const GUIDES: GuideContent[] = [
  NIKAH_NAMA_GUIDE,
  E_STAMP_GUIDE,
  BAIL_GUIDE,
  SUCCESSION_CERTIFICATE_GUIDE,
  MINIMUM_WAGE_GUIDE,
  NTN_GUIDE,
  COMPANY_REGISTRATION_GUIDE,
  LABOUR_LAWS_GUIDE,
  DIVORCE_KHULA_GUIDE,
  PROPERTY_TRANSFER_GUIDE,
  INHERITANCE_GUIDE,
];

const siteOrigin = () => (process.env.NEXT_PUBLIC_BASE_URL || "https://qanoonmate.com").replace(/\/$/, "");

export const getGuides = () => GUIDES;

export const getGuide = (slug: string) => GUIDES.find((guide) => guide.slug === slug);

export const guideMetadata = (guide: GuideContent): Metadata => {
  const path = `/guides/${guide.slug}`;
  return {
    title: siteTitle(guide.seo.title),
    description: guide.seo.description,
    alternates: { canonical: path },
    openGraph: { title: guide.seo.title, description: guide.seo.description, url: path, type: "article", images: [{ url: guide.hero.image.src, alt: guide.hero.image.alt }] },
    twitter: { card: "summary_large_image", title: guide.seo.title, description: guide.seo.description, images: [guide.hero.image.src] },
  };
};

export const guideBreadcrumbStructuredData = (guide: GuideContent) => {
  const origin = siteOrigin();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: origin },
      { "@type": "ListItem", position: 2, name: guide.hero.crumb, item: `${origin}/guides/${guide.slug}` },
    ],
  };
};

export const guideHowToStructuredData = (guide: GuideContent) => ({
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: guide.stepsTitle,
  step: guide.steps.map((step, index) => ({ "@type": "HowToStep", position: index + 1, name: step.title, text: step.body })),
});
