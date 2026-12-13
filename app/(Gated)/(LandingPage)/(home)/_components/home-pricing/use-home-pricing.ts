'use client';

import { useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useAnalytics } from '@/hooks/use-analytics';
import { PRICING_PACKAGE_COPY } from './home-pricing.copy';
import { WALLET_HREF } from './home-pricing.constants';
import type { PricingPackage } from './home-pricing.types';

export const useHomePricing = () => {
  const router = useRouter();
  const { trackPricingPlanClick } = useAnalytics();

  const buy = useCallback((plan: PricingPackage) => {
    trackPricingPlanClick({ packageName: PRICING_PACKAGE_COPY[plan.id].name, price: plan.priceUsd, qcAmount: plan.credits, isPopular: plan.popular });
    router.push(WALLET_HREF);
  }, [router, trackPricingPlanClick]);

  return { buy };
};
