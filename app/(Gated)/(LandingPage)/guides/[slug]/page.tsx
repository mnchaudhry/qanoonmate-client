import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import GuidePage from '../_components/guide-page';
import { getGuide, getGuides, guideMetadata } from '../_content/guides.utils';
import type { GuideRouteProps } from './page.types';

export const dynamicParams = false;

export const generateStaticParams = () => getGuides().map((guide) => ({ slug: guide.slug }));

export const generateMetadata = async ({ params }: GuideRouteProps): Promise<Metadata> => {
  const { slug } = await params;
  const guide = getGuide(slug);
  return guide ? guideMetadata(guide) : {};
};

const GuideRoute = async ({ params }: GuideRouteProps) => {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();
  return <GuidePage guide={guide} />;
};

export default GuideRoute;
