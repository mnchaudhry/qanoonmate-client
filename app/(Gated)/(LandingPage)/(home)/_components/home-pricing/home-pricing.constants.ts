import type { PricingPackage } from './home-pricing.types';

export const WALLET_HREF = '/wallet';

export const PRICING_PACKAGES: PricingPackage[] = [
  { id: 'starter', credits: 50, priceUsd: 5, popular: false },
  { id: 'standard', credits: 120, priceUsd: 10, popular: true },
  { id: 'premium', credits: 300, priceUsd: 20, popular: false },
];
