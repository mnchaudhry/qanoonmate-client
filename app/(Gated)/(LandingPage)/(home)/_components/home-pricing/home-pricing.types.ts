export type PricingPackageId = 'starter' | 'standard' | 'premium';

export interface PricingPackage {
  id: PricingPackageId;
  credits: number;
  priceUsd: number;
  popular: boolean;
}

export interface PricingPackageCopy {
  name: string;
  description: string;
  features: string[];
}

export interface PackageCardProps {
  plan: PricingPackage;
  onBuy: (plan: PricingPackage) => void;
}
