import { SITE_HREFS } from '../../../_components/site-links/site-links.constants';
import type { SiteExploreLink, SiteImage, SiteLink, SiteStep, SiteUseCase } from '../../../_components/site-kit/site-kit.types';
import { assetUrl } from "@/lib/assets";

export const HOME_HOW_IT_WORKS_COPY = {
  eyebrow: 'How it works',
  title: 'From question to the law in three steps',
  description: 'No legal knowledge needed. Ask in plain words and follow the answer back to the law.',
};

export const HOME_STEPS: SiteStep[] = [
  {
    title: 'Ask your question',
    body: 'Type it the way you would ask a friend, about a cheque, a rent dispute, a nikah or a job.',
    image: { src: assetUrl("home/how-ask.webp"), alt: 'An illustrated phone with an empty chat box and a green question mark' },
  },
  {
    title: 'Get an answer with its source',
    body: 'QanoonMate replies in a few short points and names the Act, section or judgment behind each one.',
    image: { src: assetUrl("home/how-answer.webp"), alt: 'An illustrated answer card tagged with a section symbol beside an open law book' },
  },
  {
    title: 'Read the law or ask a lawyer',
    body: 'Open the source and read it for free, or book a lawyer when you need advice on your own case.',
    image: { src: assetUrl("home/how-next.webp"), alt: 'An illustrated open book beside a lawyer meeting a client' },
  },
];

export const HOME_USE_CASES_COPY = {
  eyebrow: 'Who it is for',
  title: 'Built for everyone who deals with Pakistani law',
  description: 'Whether you practise law, study it or just need to understand it, QanoonMate saves you the search.',
  linkLabel: 'See how',
};

export const HOME_USE_CASES: SiteUseCase[] = [
  { title: 'Lawyers', body: 'Find sections and judgments fast, summarize files and get booked by new clients.', href: SITE_HREFS.forLawyers, image: { src: assetUrl("home/use-lawyers.webp"), alt: 'An advocate reviewing case files on a laptop in a court bar room' } },
  { title: 'Law students', body: 'Read Acts section by section and turn long judgments into notes you can revise from.', href: SITE_HREFS.forLawStudents, image: { src: assetUrl("home/use-students.webp"), alt: 'Two law students studying together with law books and a laptop' } },
  { title: 'Businesses', body: 'Check contracts, draft letters and agreements, and understand tax and labour rules.', href: SITE_HREFS.forBusinesses, image: { src: assetUrl("home/use-business.webp"), alt: 'A business owner reading a contract in her office' } },
  { title: 'Individuals', body: 'Understand your rights in family, property and police matters before you act.', href: SITE_HREFS.forIndividuals, image: { src: assetUrl("home/use-individuals.webp"), alt: 'A father and his daughter going through property papers at home' } },
];

export const HOME_CTA_BAND = {
  title: 'Ask your first legal question',
  body: 'Type it the way you would ask a friend. The answer names the law behind it, and reading that law is free.',
  primary: { label: 'Ask a legal question', href: '/chat' } satisfies SiteLink,
  secondary: { label: 'Browse the law', href: SITE_HREFS.acts } satisfies SiteLink,
  image: { src: assetUrl("home/cta-court.webp"), alt: 'Lawyers walking up the marble steps of a high court in the morning' } satisfies SiteImage,
};

export const HOME_EXPLORE_TITLE = 'Keep exploring QanoonMate';

export const HOME_EXPLORE_LINKS: SiteExploreLink[] = [
  { title: 'Acts of Pakistan', body: 'Every Act, split into sections you can read for free.', href: SITE_HREFS.acts, image: { src: assetUrl("home/library-acts.webp"), alt: 'Shelves of green statute volumes' } },
  { title: 'Legal templates', body: 'Letters, deeds and notices in the usual Pakistani format.', href: SITE_HREFS.templates, image: { src: assetUrl("home/library-templates.webp"), alt: 'A letter, a deed on stamp paper and a sealed notice' } },
  { title: 'Step-by-step guides', body: 'The steps, papers and offices for common legal tasks.', href: SITE_HREFS.guides, image: { src: assetUrl("home/library-guides.webp"), alt: 'An illustrated five-step path from a form to a certificate' } },
  { title: 'Free calculators', body: 'Work out salary tax, inheritance shares and gratuity.', href: SITE_HREFS.tools, image: { src: assetUrl("home/blog-tax.webp"), alt: 'An illustration of a calculator, coins and a salary slip' } },
];
