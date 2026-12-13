import type { Metadata } from 'next';
import { CHATGPT_COMPARE } from './chatgpt.copy';
import type { CompareContent } from './compare.types';

const COMPARES: CompareContent[] = [CHATGPT_COMPARE];

export const getCompares = () => COMPARES;

export const getCompare = (slug: string) => COMPARES.find((item) => item.slug === slug);

export const compareMetadata = (item: CompareContent): Metadata => {
  const url = `https://qanoonmate.com/compare/${item.slug}`;
  return {
    title: item.seo.title,
    description: item.seo.description,
    alternates: { canonical: url },
    openGraph: { title: item.seo.title, description: item.seo.description, url, type: 'website' },
    twitter: { card: 'summary_large_image', title: item.seo.title, description: item.seo.description },
  };
};
