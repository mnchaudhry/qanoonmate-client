'use client';

import { useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useAnalytics } from '@/hooks/use-analytics';
import type { SitePricingPlan } from '../site-kit.types';
import { SITE_PRICING_WALLET_HREF } from './site-pricing.constants';

export const useSitePricing = () => {
  const router = useRouter();
  const { trackPricingPlanClick } = useAnalytics();

  const buy = useCallback((plan: SitePricingPlan) => {
    trackPricingPlanClick({ packageName: plan.name, price: plan.priceUsd, qcAmount: plan.credits, isPopular: plan.popular });
    router.push(SITE_PRICING_WALLET_HREF);
  }, [router, trackPricingPlanClick]);

  return { buy };
};
