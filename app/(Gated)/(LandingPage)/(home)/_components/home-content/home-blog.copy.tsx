import { SITE_HREFS } from '../../../_components/site-links/site-links.constants';
import type { SiteBlogPost, SiteLink } from '../../../_components/site-kit/site-kit.types';
import { assetUrl } from "@/lib/assets";

export const HOME_BLOG_COPY = {
  title: 'Pakistani law, explained in plain words',
  description: 'Articles on the legal questions people ask most, each linked to the Act or guide behind it.',
};

export const HOME_BLOG_POSTS: SiteBlogPost[] = [
  { href: '/blogs/what-is-an-fir', topic: 'Criminal law', title: 'What is an FIR and how to register one', excerpt: 'What an FIR is, where to file it, what to write in it, and what you can do if the police refuse to register it.', image: { src: assetUrl("home/blog-fir.webp"), alt: 'A police station desk at night with a register open and an application being handed over' } },
  { href: '/blogs/income-tax-slabs', topic: 'Tax', title: 'Income tax slabs 2026-27 (tax card)', excerpt: 'The salary tax slabs for the year and how to work out what you owe.', image: { src: assetUrl("home/blog-tax.webp"), alt: 'An illustration of a calculator, rising coins, a salary slip and a calendar' } },
  { href: '/blogs/gratuity-in-pakistan', topic: 'Employment', title: 'Gratuity in Pakistan: who gets it and how much', excerpt: 'Who is entitled to gratuity and how the amount is worked out.', image: { src: assetUrl("home/blog-gratuity.webp"), alt: 'A factory worker receiving an envelope and a handshake from a manager' } },
  { href: '/blogs/haq-mehr', topic: 'Marriage', title: 'Haq mehr in Islam and in Pakistani law', excerpt: 'What haq mehr is, how it is written in the nikah nama and how it can be claimed.', image: { src: assetUrl("home/blog-mehr.webp"), alt: 'A red dupatta, a ring box, flower garlands and a marriage document on silk' } },
  { href: '/blogs/nikah-nama-sample', topic: 'Marriage', title: 'Nikah nama sample: a filled example, column by column', excerpt: 'Every column of the nikah nama, filled in with an example and explained.', image: { src: assetUrl("home/blog-nikahsample.webp"), alt: 'A 3D illustration of a form with ticked columns, a pen and a magnifying glass' } },
];

export const HOME_POPULAR_GUIDES: SiteLink[] = [
  { label: 'Nikah nama', href: SITE_HREFS.nikahNama },
  { label: 'Bail', href: SITE_HREFS.bail },
  { label: 'Succession certificate', href: SITE_HREFS.successionCertificate },
  { label: 'E-stamp paper', href: SITE_HREFS.eStampPaper },
  { label: 'NTN registration', href: SITE_HREFS.ntnRegistration },
  { label: 'Company registration', href: SITE_HREFS.companyRegistration },
];
