import type { SiteFaqItem } from '../../../_components/site-kit/site-kit.types';
import type { CompareGroup, PricingPlan, PricingStep } from './pricing-page.types';
import { assetUrl } from "@/lib/assets";

export const PRICING_HERO_COPY = {
  breadcrumbs: [{ label: 'Home', href: '/' }, { label: 'Pricing', href: '/pricing' }],
  title: ['Choose a', 'credit package'],
  popular: 'Popular',
  cadence: 'one-time',
  credits: 'credits',
  buy: 'Buy credits',
  footnote: 'Prices are in US dollars. Each package is a one-time payment, not a subscription.',
};

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    blurb: 'For a few questions about your own situation.',
    price: '$5',
    credits: 50,
    priceUsd: 5,
    isFeatured: false,
    image: { src: assetUrl("home/use-individuals.webp"), alt: 'A father and daughter reading property papers at home' },
    features: ['200 legal AI questions', '25 document summaries', '10 minutes with a lawyer'],
  },
  {
    id: 'standard',
    name: 'Standard',
    blurb: 'For people who use QanoonMate every week.',
    price: '$10',
    credits: 120,
    priceUsd: 10,
    isFeatured: true,
    image: { src: assetUrl("home/use-business.webp"), alt: 'A business owner reading a contract in her office' },
    features: ['480 legal AI questions', '60 document summaries', '24 minutes with a lawyer'],
  },
  {
    id: 'premium',
    name: 'Premium',
    blurb: 'For daily work, such as lawyers and law students.',
    price: '$20',
    credits: 300,
    priceUsd: 20,
    isFeatured: false,
    image: { src: assetUrl("home/use-lawyers.webp"), alt: 'An advocate working on a laptop in a busy bar room' },
    features: ['1,200 legal AI questions', '150 document summaries', '60 minutes with a lawyer'],
  },
];

export const PRICING_COMPARE_COPY = { title: 'Compare plans', featureHeader: 'What you get', planHeaders: ['Starter', 'Standard', 'Premium'] as const };

export const PRICING_COMPARE: CompareGroup[] = [
  {
    title: 'Free on every plan',
    rows: [
      { feature: 'Read Acts and case laws', values: [true, true, true] },
      { feature: 'Step-by-step legal guides', values: [true, true, true] },
      { feature: 'Legal dictionary', values: [true, true, true] },
    ],
  },
  {
    title: 'Paid with credits',
    rows: [
      { feature: 'Credits in the package', values: ['50', '120', '300'] },
      { feature: 'Legal AI questions (0.25 credits each)', values: ['200', '480', '1,200'] },
      { feature: 'Document summaries (2 credits each)', values: ['25', '60', '150'] },
      { feature: 'Library downloads (1 credit each)', values: ['50', '120', '300'] },
      { feature: 'Lawyer time (5 credits a minute)', values: ['10 min', '24 min', '60 min'] },
    ],
  },
];

export const PRICING_STEPS_COPY = { title: 'How credits are spent' };

export const PRICING_STEPS: PricingStep[] = [
  { title: 'Ask a question', body: 'Each question to the legal AI chat takes 0.25 credits. The answer names the law it used.', image: { src: assetUrl("home/how-ask.webp"), alt: 'A phone with a question bubble' } },
  { title: 'Summarize a document', body: 'A judgment, contract or notice summary takes 2 credits, however long the document is.', image: { src: assetUrl("home/how-answer.webp"), alt: 'A document with a section tag beside a law book' } },
  { title: 'Talk to a lawyer', body: 'Time with a verified lawyer takes 5 credits a minute. You see the cost before you book.', image: { src: assetUrl("home/how-next.webp"), alt: 'A highlighted page next to a lawyer meeting a client' } },
];

export const PRICING_FAQ_COPY = { title: 'Questions about pricing' };

export const PRICING_FAQS: SiteFaqItem[] = [
  { question: 'How do credits work?', answer: 'You buy a package of credits once. Each service takes a set number of credits when you use it, and the rest stay in your account.' },
  { question: 'Is reading the law free?', answer: 'Yes. Reading Acts, case laws, guides and the legal dictionary costs nothing. Credits are only used when you ask, summarize, download or book a lawyer.' },
  { question: 'Is this a subscription?', answer: 'No. Each package is a one-time payment. You are not charged again unless you buy another package.' },
  { question: 'How much does one question cost?', answer: 'A question to the legal AI chat costs 0.25 credits, so the Starter package covers 200 questions.' },
  { question: 'What happens when I run out of credits?', answer: 'You can keep reading the law for free. To ask, summarize or book a lawyer again, buy another package from your wallet.' },
  { question: 'How do lawyer consultations work?', answer: 'You choose a verified lawyer from the directory and either pay their hourly rate or agree a fixed price for a piece of work before it starts.' },
];

export const PRICING_WALLET_HREF = '/client/wallet';
