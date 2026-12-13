import type { SitePricingPlan } from '../site-kit.types';

export const SITE_PRICING_COPY = {
  eyebrow: 'Pricing',
  title: 'Pay only for what you use',
  description: 'Buy a package of credits once and spend them on answers, summaries and drafts. Reading the law is always free.',
  credits: 'credits',
  oneTime: 'one-time',
  popular: 'Most popular',
  buy: 'Buy credits',
  note: 'Prices are in US dollars.',
};

export const SITE_PRICING_PLANS: SitePricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    description: 'For trying QanoonMate on a few questions and documents.',
    credits: 50,
    priceUsd: 5,
    popular: false,
    features: ['200 chatbot questions (0.25 credits each)', '25 document summaries (2 credits each)', '50 library downloads (1 credit each)', '10 minutes of lawyer consultation'],
  },
  {
    id: 'standard',
    name: 'Standard',
    description: 'For people who use QanoonMate regularly.',
    credits: 120,
    priceUsd: 10,
    popular: true,
    features: ['480 chatbot questions (0.25 credits each)', '60 document summaries (2 credits each)', '120 library downloads (1 credit each)', '24 minutes of lawyer consultation'],
  },
  {
    id: 'premium',
    name: 'Premium',
    description: 'For heavy use, such as lawyers and law students.',
    credits: 300,
    priceUsd: 20,
    popular: false,
    features: ['1,200 chatbot questions (0.25 credits each)', '150 document summaries (2 credits each)', '300 library downloads (1 credit each)', '60 minutes of lawyer consultation'],
  },
];
