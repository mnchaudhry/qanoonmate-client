'use client';

import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { reveal } from '../../../../_components/site-kit/site-kit.utils';
import { PRICING_HERO_COPY, PRICING_PLANS } from '../pricing-page.copy';
import HeroHeadline from './hero-headline';
import PlanCard from './plan-card';
import { usePricingHero } from './use-pricing-hero';

const PricingHero = () => {
  const { buy } = usePricingHero();
  const [home, current] = PRICING_HERO_COPY.breadcrumbs;

  return (
    <section className="bg-background px-6 pb-20 pt-28 md:px-10 md:pb-28 md:pt-36">
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-muted-foreground">
          <Link href={home.href} className="transition-colors hover:text-foreground">{home.label}</Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden />
          <span className="text-foreground">{current.label}</span>
        </nav>
        <HeroHeadline lines={PRICING_HERO_COPY.title} />
        <motion.div {...reveal(0.5)} className="mt-6">
          <ul className="grid gap-6 md:grid-cols-3">
            {PRICING_PLANS.map((plan) => (
              <PlanCard key={plan.id} plan={plan} onBuy={buy} />
            ))}
          </ul>
          <p className="mt-6 text-sm text-muted-foreground">{PRICING_HERO_COPY.footnote}</p>
        </motion.div>
      </div>
    </section>
  );
};

export default PricingHero;
