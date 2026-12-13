import type { Metadata } from 'next';
import type { GuideContent } from './guides.types';
import { NIKAH_NAMA_GUIDE } from './nikah-nama.copy';

const GUIDES: GuideContent[] = [NIKAH_NAMA_GUIDE];

export const getGuides = () => GUIDES;

export const getGuide = (slug: string) => GUIDES.find((guide) => guide.slug === slug);

export const guideMetadata = (guide: GuideContent): Metadata => {
  const url = `https://qanoonmate.com/guides/${guide.slug}`;
  return {
    title: guide.seo.title,
    description: guide.seo.description,
    alternates: { canonical: url },
    openGraph: { title: guide.seo.title, description: guide.seo.description, url, type: 'article', images: [{ url: guide.hero.image.src }] },
    twitter: { card: 'summary_large_image', title: guide.seo.title, description: guide.seo.description },
  };
};

export const guideHowToStructuredData = (guide: GuideContent) => ({
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: guide.stepsTitle,
  step: guide.steps.map((step, index) => ({ '@type': 'HowToStep', position: index + 1, name: step.title, text: step.body })),
});
