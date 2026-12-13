import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FeaturePage from "../../_components/site-kit/feature-page";
import { featurePageMetadata } from "../../_components/site-kit/feature-page/feature-page.utils";
import { getUseCasePage, USE_CASE_DETAIL_PAGES } from "../_content/use-case-pages";

type UseCaseSlugPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export const generateStaticParams = () => USE_CASE_DETAIL_PAGES.map((page) => ({ slug: page.slug }));

export const generateMetadata = async ({ params }: UseCaseSlugPageProps): Promise<Metadata> => {
  const { slug } = await params;
  const page = getUseCasePage(slug);
  if (!page) return {};
  return featurePageMetadata(page);
};

const UseCaseSlugPage = async ({ params }: UseCaseSlugPageProps) => {
  const { slug } = await params;
  const page = getUseCasePage(slug);
  if (!page) notFound();
  return <FeaturePage page={page} />;
};

export default UseCaseSlugPage;
