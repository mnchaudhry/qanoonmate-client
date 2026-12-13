import type { PricingPackageCopy, PricingPackageId } from './home-pricing.types';

export const PRICING_COPY = {
  eyebrow: 'Pricing',
  title: 'Pay only for what you use',
  description: 'Buy a package of credits once and spend them on answers, summaries and drafts. Reading the law is always free.',
  credits: 'credits',
  oneTime: 'one-time',
  popular: 'Most popular',
  buy: 'Buy credits',
  note: 'Prices are in US dollars.',
};

export const PRICING_PACKAGE_COPY: Record<PricingPackageId, PricingPackageCopy> = {
  starter: {
    name: 'Starter',
    description: 'For trying QanoonMate on a few questions and documents.',
    features: ['200 chatbot questions (0.25 credits each)', '25 document summaries (2 credits each)', '50 library downloads (1 credit each)', '10 minutes of lawyer consultation'],
  },
  standard: {
    name: 'Standard',
    description: 'For people who use QanoonMate regularly.',
    features: ['480 chatbot questions (0.25 credits each)', '60 document summaries (2 credits each)', '120 library downloads (1 credit each)', '24 minutes of lawyer consultation'],
  },
  premium: {
    name: 'Premium',
    description: 'For heavy use, such as lawyers and law students.',
    features: ['1,200 chatbot questions (0.25 credits each)', '150 document summaries (2 credits each)', '300 library downloads (1 credit each)', '60 minutes of lawyer consultation'],
  },
};
