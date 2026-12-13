import type { Metadata } from "next";
import type { UseCaseContent } from "./audience.types";
import { BUSINESSES_USE_CASE } from "./businesses.copy";
import { USE_CASES_HUB } from "./hub.copy";
import { INDIVIDUALS_USE_CASE } from "./individuals.copy";
import { LAW_STUDENTS_USE_CASE } from "./law-students.copy";
import { LAWYERS_USE_CASE } from "./lawyers.copy";

const USE_CASES: UseCaseContent[] = [LAWYERS_USE_CASE, LAW_STUDENTS_USE_CASE, BUSINESSES_USE_CASE, INDIVIDUALS_USE_CASE];

export const getUseCaseHub = () => USE_CASES_HUB;

export const getUseCases = () => USE_CASES;

export const getUseCase = (slug: string) => USE_CASES.find((item) => item.slug === slug);

export const casePageMetadata = (item: UseCaseContent): Metadata => {
  const path = `/use-cases/${item.slug}`;
  return {
    title: item.seo.title,
    description: item.seo.description,
    alternates: { canonical: path },
    openGraph: { title: item.seo.title, description: item.seo.description, url: path, type: "website", images: [{ url: item.hero.image.src, alt: item.hero.image.alt }] },
    twitter: { card: "summary_large_image", title: item.seo.title, description: item.seo.description, images: [item.hero.image.src] },
  };
};

export const caseHubMetadata = (): Metadata => {
  const hub = USE_CASES_HUB;
  return {
    title: hub.seo.title,
    description: hub.seo.description,
    alternates: { canonical: "/use-cases" },
    openGraph: { title: hub.seo.title, description: hub.seo.description, url: "/use-cases", type: "website" },
    twitter: { card: "summary_large_image", title: hub.seo.title, description: hub.seo.description },
  };
};
