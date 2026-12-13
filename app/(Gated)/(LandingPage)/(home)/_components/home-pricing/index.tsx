'use client';

import SectionHeading from '../SectionHeading';
import { PRICING_PACKAGES } from './home-pricing.constants';
import { PRICING_COPY } from './home-pricing.copy';
import PackageCard from './package-card';
import { useHomePricing } from './use-home-pricing';

const HomePricing = () => {
  const { buy } = useHomePricing();

  return (
    <section className="bg-surface px-4 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow={PRICING_COPY.eyebrow} title={PRICING_COPY.title} description={PRICING_COPY.description} />
        <div className="grid gap-6 pt-3 md:grid-cols-3">
          {PRICING_PACKAGES.map((plan) => (
            <PackageCard key={plan.id} plan={plan} onBuy={buy} />
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-muted-foreground">{PRICING_COPY.note}</p>
      </div>
    </section>
  );
};

export default HomePricing;
