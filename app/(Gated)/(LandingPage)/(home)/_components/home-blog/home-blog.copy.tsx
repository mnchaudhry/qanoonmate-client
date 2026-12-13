import { SITE_HREFS as H } from '../../../_components/site-links/site-links.constants';
import type { BlogPostCopy, BlogPostId, GuideLink } from './home-blog.types';

export const BLOG_COPY = {
  eyebrow: 'Blog',
  title: 'Pakistani law, explained in plain words',
  description: 'Articles on the legal questions people ask most, each linked to the Act or guide behind it.',
  read: 'Read',
  guidesLabel: 'Popular guides',
  cta: 'Read the blog',
};

export const BLOG_POST_COPY: Record<BlogPostId, BlogPostCopy> = {
  fir: {
    topic: 'Criminal law',
    title: 'What is an FIR and how to register one',
    excerpt: 'What an FIR is, where to file it, what to write in it, and what you can do if the police refuse to register it.',
    imageAlt: 'A police station desk at night with a register open and an application being handed over',
  },
  tax: {
    topic: 'Tax',
    title: 'Income tax slabs 2026-27 (tax card)',
    excerpt: 'The salary tax slabs for the year and how to work out what you owe.',
    imageAlt: 'An illustration of a calculator, rising coins, a salary slip and a calendar',
  },
  gratuity: {
    topic: 'Employment',
    title: 'Gratuity in Pakistan: who gets it and how much',
    excerpt: 'Who is entitled to gratuity and how the amount is worked out.',
    imageAlt: 'A factory worker receiving an envelope and a handshake from a manager',
  },
  mehr: {
    topic: 'Marriage',
    title: 'Haq mehr in Islam and in Pakistani law',
    excerpt: 'What haq mehr is, how it is written in the nikah nama and how it can be claimed.',
    imageAlt: 'A red dupatta, a ring box, flower garlands and a marriage document on silk',
  },
  nikahsample: {
    topic: 'Marriage',
    title: 'Nikah nama sample: a filled example, column by column',
    excerpt: 'Every column of the nikah nama, filled in with an example and explained.',
    imageAlt: 'A 3D illustration of a form with ticked columns, a pen and a magnifying glass',
  },
};

export const POPULAR_GUIDES: GuideLink[] = [
  { label: 'Nikah nama', href: H.nikahNama },
  { label: 'Bail', href: H.bail },
  { label: 'Succession certificate', href: H.successionCertificate },
  { label: 'E-stamp paper', href: H.eStampPaper },
  { label: 'NTN registration', href: H.ntnRegistration },
  { label: 'Company registration', href: H.companyRegistration },
];
