import type { Metadata } from "next";
import { siteTitle } from "@/lib/site-metadata";
import { toFaqStructuredData } from "../site-faq/site-faq.utils";
import type { ActPageContent } from "./act-page.types";

export const actPageMetadata = (page: ActPageContent): Metadata => {
  const image = { url: page.hero.image.src, width: 1200, height: 896, alt: page.hero.image.alt };

  return {
    title: siteTitle(page.title),
    description: page.description,
    alternates: { canonical: page.path },
    openGraph: { title: page.title, description: page.description, url: page.path, type: "website", images: [image] },
    twitter: { card: "summary_large_image", title: page.title, description: page.description, images: [image.url] },
  };
};

export const actPageStructuredData = (page: ActPageContent, baseUrl: string) => [
  {
    "@type": "Legislation",
    name: page.legislation.name,
    alternateName: page.legislation.alternateName,
    legislationIdentifier: page.legislation.identifier,
    legislationDate: page.legislation.datePassed,
    legislationJurisdiction: "PK",
    inLanguage: "en",
    url: `${baseUrl}${page.path}`,
  },
  toFaqStructuredData(page.faqItems),
  {
    "@type": "BreadcrumbList",
    itemListElement: page.hero.breadcrumbs.map((crumb, index) => ({ "@type": "ListItem", position: index + 1, name: crumb.label, item: crumb.href === "/" ? baseUrl : `${baseUrl}${crumb.href}` })),
  },
];
