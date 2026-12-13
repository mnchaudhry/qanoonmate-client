import type { Metadata } from 'next';
import { LAWYERS_USE_CASE } from './lawyers.copy';
import type { UseCaseContent } from './use-cases.types';

const USE_CASES: UseCaseContent[] = [LAWYERS_USE_CASE];

export const getUseCases = () => USE_CASES;

export const getUseCase = (slug: string) => USE_CASES.find((item) => item.slug === slug);

export const useCaseMetadata = (item: UseCaseContent): Metadata => {
  const url = `https://qanoonmate.com/use-cases/${item.slug}`;
  return {
    title: item.seo.title,
    description: item.seo.description,
    alternates: { canonical: url },
    openGraph: { title: item.seo.title, description: item.seo.description, url, type: 'website', images: [{ url: item.hero.image.src }] },
    twitter: { card: 'summary_large_image', title: item.seo.title, description: item.seo.description },
  };
};
