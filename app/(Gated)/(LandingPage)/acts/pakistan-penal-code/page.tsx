import type { Metadata } from "next";
import StructuredData from "@/components/structured-data";
import { toFaqStructuredData } from "../../_components/site-kit/site-faq/site-faq.utils";
import ActStatute from "./_components/act-statute";
import { PAKISTAN_PENAL_CODE } from "./_content/pakistan-penal-code.copy";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://qanoonmate.com";

export const metadata: Metadata = {
  title: PAKISTAN_PENAL_CODE.title,
  description: PAKISTAN_PENAL_CODE.description,
  alternates: { canonical: PAKISTAN_PENAL_CODE.path },
  openGraph: { title: PAKISTAN_PENAL_CODE.title, description: PAKISTAN_PENAL_CODE.description, url: PAKISTAN_PENAL_CODE.path, type: "website" },
  twitter: { card: "summary", title: PAKISTAN_PENAL_CODE.title, description: PAKISTAN_PENAL_CODE.description },
};

const PakistanPenalCodePage = () => (
  <>
    <StructuredData data={toFaqStructuredData(PAKISTAN_PENAL_CODE.questions)} />
    <StructuredData
      data={{
        "@type": "BreadcrumbList",
        itemListElement: PAKISTAN_PENAL_CODE.breadcrumbs.map((crumb, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: crumb.label,
          item: crumb.href === "/" ? baseUrl : `${baseUrl}${crumb.href}`,
        })),
      }}
    />
    <ActStatute page={PAKISTAN_PENAL_CODE} />
  </>
);

export default PakistanPenalCodePage;
