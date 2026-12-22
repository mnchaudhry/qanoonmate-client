import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteBreadcrumbSchema from "../../_components/site-kit/site-breadcrumb-schema";
import UseCasePage from "../_components/use-case-page";
import { casePageMetadata, getUseCase, getUseCases } from "../_content/audience.utils";
import type { UseCaseRouteProps } from "./page.types";

export const dynamicParams = false;

export const generateStaticParams = () => getUseCases().map((item) => ({ slug: item.slug }));

export const generateMetadata = async ({ params }: UseCaseRouteProps): Promise<Metadata> => {
  const { slug } = await params;
  const item = getUseCase(slug);
  return item ? casePageMetadata(item) : {};
};

const UseCaseRoute = async ({ params }: UseCaseRouteProps) => {
  const { slug } = await params;
  const item = getUseCase(slug);
  if (!item) notFound();
  return (
    <>
      <SiteBreadcrumbSchema
        trail={[
          { name: "Use cases", path: "/use-cases" },
          { name: item.hero.crumb, path: `/use-cases/${item.slug}` },
        ]}
      />
      <UseCasePage content={item} />
    </>
  );
};

export default UseCaseRoute;
