'use client';

import { useRouter } from 'next/navigation';
import { useCallback } from 'react';
import { useAnalytics } from '@/hooks/use-analytics';
import { PRICING_WALLET_HREF } from '../pricing-page.copy';
import type { PricingPlan } from '../pricing-page.types';

export const usePricingHero = () => {
  const router = useRouter();
  const { trackPricingPlanClick } = useAnalytics();

  const buy = useCallback(
    (plan: PricingPlan) => {
      trackPricingPlanClick({ packageName: plan.name, price: plan.priceUsd, qcAmount: plan.credits, isPopular: plan.isFeatured });
      router.push(PRICING_WALLET_HREF);
    },
    [router, trackPricingPlanClick],
  );

  return { buy };
};
