export interface PricingPlan {
  id: string;
  name: string;
  blurb: string;
  price: string;
  credits: number;
  priceUsd: number;
  isFeatured: boolean;
  image: { src: string; alt: string };
  features: string[];
}

export type CompareValue = string | boolean;

export interface CompareRow {
  feature: string;
  values: [CompareValue, CompareValue, CompareValue];
}

export interface CompareGroup {
  title: string;
  rows: CompareRow[];
}

export interface PricingStep {
  title: string;
  body: string;
  image: { src: string; alt: string };
}
