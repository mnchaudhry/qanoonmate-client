import StructuredData from "@/components/structured-data";
import SiteFaq from "../../../_components/site-kit/site-faq";
import { toFaqStructuredData } from "../../../_components/site-kit/site-faq/site-faq.utils";
import type { GuideContent } from "../../_content/guides.types";
import { guideBreadcrumbStructuredData, guideHowToStructuredData } from "../../_content/guides.utils";
import GuideChecklist from "./guide-checklist";
import GuideColumns from "./guide-columns";
import GuideHero from "./guide-hero";
import GuideSteps from "./guide-steps";

const GuidePage = ({ guide }: { guide: GuideContent }) => (
  <>
    <StructuredData data={guideBreadcrumbStructuredData(guide)} />
    <StructuredData data={guideHowToStructuredData(guide)} />
    <StructuredData data={toFaqStructuredData(guide.faqs)} />
    <GuideHero hero={guide.hero} />
    <GuideSteps title={guide.stepsTitle} steps={guide.steps} />
    <GuideColumns guide={guide} />
    <GuideChecklist guide={guide} />
    <SiteFaq tone="background" title={guide.faqTitle} items={guide.faqs} />
  </>
);

export default GuidePage;
