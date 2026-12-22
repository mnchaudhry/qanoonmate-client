import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteBreadcrumbSchema from "../../_components/site-kit/site-breadcrumb-schema";
import ComparePage from "../_components/compare-page";
import { compareMetadata, getCompare, getCompares } from "../_content/compare.utils";
import type { CompareRouteProps } from "./page.types";

export const dynamicParams = false;

export const generateStaticParams = () => getCompares().map((item) => ({ slug: item.slug }));

export const generateMetadata = async ({ params }: CompareRouteProps): Promise<Metadata> => {
  const { slug } = await params;
  const item = getCompare(slug);
  return item ? compareMetadata(item) : {};
};

const CompareRoute = async ({ params }: CompareRouteProps) => {
  const { slug } = await params;
  const item = getCompare(slug);
  if (!item) notFound();
  return (
    <>
      <SiteBreadcrumbSchema
        trail={[
          { name: "Compare", path: "/compare" },
          { name: item.hero.crumb, path: `/compare/${item.slug}` },
        ]}
      />
      <ComparePage content={item} />
    </>
  );
};

export default CompareRoute;
