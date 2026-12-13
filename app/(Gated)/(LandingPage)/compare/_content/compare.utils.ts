import type { Metadata } from "next";
import { CHATGPT_COMPARE } from "./chatgpt.copy";
import type { CompareContent } from "./compare.types";
import { DIGILAWYER_COMPARE } from "./digilawyer.copy";
import { COMPARE_HUB } from "./hub.copy";
import { PAKISTAN_LAW_BOT_COMPARE } from "./pakistan-law-bot.copy";
import { PAKISTAN_LAW_SITE_COMPARE } from "./pakistan-law-site.copy";
import { QANOONAI_COMPARE } from "./qanoonai.copy";

const COMPARES: CompareContent[] = [DIGILAWYER_COMPARE, PAKISTAN_LAW_SITE_COMPARE, PAKISTAN_LAW_BOT_COMPARE, QANOONAI_COMPARE, CHATGPT_COMPARE];

export const getCompareHub = () => COMPARE_HUB;

export const getCompares = () => COMPARES;

export const getCompare = (slug: string) => COMPARES.find((item) => item.slug === slug);

export const compareMetadata = (item: CompareContent): Metadata => {
  const path = `/compare/${item.slug}`;
  return {
    title: item.seo.title,
    description: item.seo.description,
    alternates: { canonical: path },
    openGraph: { title: item.seo.title, description: item.seo.description, url: path, type: "website", images: [{ url: item.verdictImage.src, alt: item.verdictImage.alt }] },
    twitter: { card: "summary_large_image", title: item.seo.title, description: item.seo.description, images: [item.verdictImage.src] },
  };
};

export const compareHubMetadata = (): Metadata => {
  const hub = COMPARE_HUB;
  return {
    title: hub.seo.title,
    description: hub.seo.description,
    alternates: { canonical: "/compare" },
    openGraph: { title: hub.seo.title, description: hub.seo.description, url: "/compare", type: "website" },
    twitter: { card: "summary_large_image", title: hub.seo.title, description: hub.seo.description },
  };
};
