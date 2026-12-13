'use client';

import SectionHeading from '../section-heading';
import SiteSection from '../site-section';
import type { SitePricingProps } from '../site-kit.types';
import PackageCard from './package-card';
import { SITE_PRICING_COPY, SITE_PRICING_PLANS } from './site-pricing.copy';
import { useSitePricing } from './use-site-pricing';

const SitePricing = ({ tone = 'surface', eyebrow = SITE_PRICING_COPY.eyebrow, title = SITE_PRICING_COPY.title, description = SITE_PRICING_COPY.description }: SitePricingProps) => {
  const { buy } = useSitePricing();

  return (
    <SiteSection tone={tone}>
      <SectionHeading eyebrow={eyebrow} title={title} description={description} tone={tone} />
      <div className="grid gap-6 pt-3 md:grid-cols-3">
        {SITE_PRICING_PLANS.map((plan) => (
          <PackageCard key={plan.id} plan={plan} onBuy={buy} />
        ))}
      </div>
      <p className="mt-6 text-center text-sm text-muted-foreground">{SITE_PRICING_COPY.note}</p>
    </SiteSection>
  );
};

export default SitePricing;
