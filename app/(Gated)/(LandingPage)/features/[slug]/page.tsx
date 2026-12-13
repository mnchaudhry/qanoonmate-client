import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FeaturePage from "../../_components/site-kit/feature-page";
import { featurePageMetadata } from "../../_components/site-kit/feature-page/feature-page.utils";
import { FEATURE_DETAIL_PAGES, getFeaturePage } from "../_content/feature-pages";

type FeatureSlugPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export const generateStaticParams = () => FEATURE_DETAIL_PAGES.map((page) => ({ slug: page.slug }));

export const generateMetadata = async ({ params }: FeatureSlugPageProps): Promise<Metadata> => {
  const { slug } = await params;
  const page = getFeaturePage(slug);
  if (!page) return {};
  return featurePageMetadata(page);
};

const FeatureSlugPage = async ({ params }: FeatureSlugPageProps) => {
  const { slug } = await params;
  const page = getFeaturePage(slug);
  if (!page) notFound();
  return <FeaturePage page={page} />;
};

export default FeatureSlugPage;
