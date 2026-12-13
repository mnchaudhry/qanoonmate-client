import StructuredData from '@/components/structured-data';
import SiteFaq from '../../../_components/site-kit/site-faq';
import { toFaqStructuredData } from '../../../_components/site-kit/site-faq/site-faq.utils';
import PricingCompare from './pricing-compare';
import { PRICING_FAQ_COPY, PRICING_FAQS } from './pricing-page.copy';
import PricingHero from './pricing-hero';
import PricingSteps from './pricing-steps';

const PricingPage = () => (
  <>
    <StructuredData data={toFaqStructuredData(PRICING_FAQS)} />
    <PricingHero />
    <PricingCompare />
    <PricingSteps />
    <SiteFaq tone="background" title={PRICING_FAQ_COPY.title} items={PRICING_FAQS} />
  </>
);

export default PricingPage;
