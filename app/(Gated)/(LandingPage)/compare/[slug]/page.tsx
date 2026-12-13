import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FeaturePage from "../../_components/site-kit/feature-page";
import { featurePageMetadata } from "../../_components/site-kit/feature-page/feature-page.utils";
import { COMPARE_DETAIL_PAGES, getComparePage } from "../_content/compare-pages";

type CompareSlugPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export const generateStaticParams = () => COMPARE_DETAIL_PAGES.map((page) => ({ slug: page.slug }));

export const generateMetadata = async ({ params }: CompareSlugPageProps): Promise<Metadata> => {
  const { slug } = await params;
  const page = getComparePage(slug);
  if (!page) return {};
  return featurePageMetadata(page);
};

const CompareSlugPage = async ({ params }: CompareSlugPageProps) => {
  const { slug } = await params;
  const page = getComparePage(slug);
  if (!page) notFound();
  return <FeaturePage page={page} />;
};

export default CompareSlugPage;
