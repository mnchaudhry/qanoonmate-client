import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ActPage from "../../_components/site-kit/act-page";
import { actPageMetadata } from "../../_components/site-kit/act-page/act-page.utils";
import { ACT_PAGES, getActPage } from "../_content/act-pages";

type ActSlugPageProps = { params: Promise<{ act: string }> };

export const dynamicParams = false;

export const generateStaticParams = () => ACT_PAGES.map((page) => ({ act: page.slug }));

export const generateMetadata = async ({ params }: ActSlugPageProps): Promise<Metadata> => {
  const { act } = await params;
  const page = getActPage(act);
  if (!page) return {};
  return actPageMetadata(page);
};

const ActSlugPage = async ({ params }: ActSlugPageProps) => {
  const { act } = await params;
  const page = getActPage(act);
  if (!page) notFound();
  return <ActPage page={page} />;
};

export default ActSlugPage;
