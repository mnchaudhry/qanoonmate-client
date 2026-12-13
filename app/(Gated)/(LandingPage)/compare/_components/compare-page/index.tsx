import StructuredData from "@/components/structured-data";
import SiteFaq from "../../../_components/site-kit/site-faq";
import { toFaqStructuredData } from "../../../_components/site-kit/site-faq/site-faq.utils";
import type { CompareContent } from "../../_content/compare.types";
import CompareHero from "./compare-hero";
import CompareTable from "./compare-table";
import CompareVerdict from "./compare-verdict";

const ComparePage = ({ content }: { content: CompareContent }) => (
  <>
    <StructuredData data={toFaqStructuredData(content.faqs)} />
    <CompareHero content={content} />
    <CompareTable content={content} />
    <CompareVerdict content={content} />
    <SiteFaq tone="background" title={content.faqTitle} items={content.faqs} />
  </>
);

export default ComparePage;
