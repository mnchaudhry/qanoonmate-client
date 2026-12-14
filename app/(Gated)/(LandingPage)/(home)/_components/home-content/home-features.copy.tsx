import { SITE_HREFS } from '../../../_components/site-links/site-links.constants';
import type { SiteLink, SiteZFoldRow } from '../../../_components/site-kit/site-kit.types';
import type { HomeFeatureCopy, HomeFeatureId } from './home-content.types';
import { assetUrl } from "@/lib/assets";

const FEATURE_COPY: Record<HomeFeatureId, HomeFeatureCopy> = {
  chat: {
    title: 'Ask a legal question',
    paragraphs: [
      ['Type your question the way you would ask a friend, in plain English. QanoonMate finds the parts of Pakistani law that apply and writes a short answer that names each Act, section or judgment it used.'],
      ['Every source opens on its own page in the ', { text: 'law library', href: SITE_HREFS.acts }, ', so you can read the exact wording yourself. Answers explain the law; for advice on your own case, ', { text: 'talk to a lawyer', href: SITE_HREFS.lawyers }, '.'],
    ],
    label: 'Section 489-F, Pakistan Penal Code',
    imageAlt: 'A phone showing a legal question and a green answer, beside a law book and scales',
  },
  library: {
    title: 'Read the law for free',
    paragraphs: [
      ['The library holds Pakistani Acts section by section, court judgments and a ', { text: 'legal dictionary', href: SITE_HREFS.legalDictionary }, ' of terms. Each section and judgment has its own page, so it is easy to find, read and share.'],
      ['Start with the most-read laws: the ', { text: 'Pakistan Penal Code', href: SITE_HREFS.ppc }, ', the ', { text: 'Code of Criminal Procedure', href: SITE_HREFS.crpc }, ' and the ', { text: 'Constitution of Pakistan', href: SITE_HREFS.constitution }, '. Reading is free; credits are only used when you ask QanoonMate to answer, summarize or draft.'],
    ],
    label: 'Free to read',
    imageAlt: 'A law student reading on a tablet in a university library',
  },
  drafting: {
    title: 'Draft legal documents',
    paragraphs: [
      ['Choose a document, answer a few questions about the people, dates and amounts involved, and QanoonMate fills in a draft in the usual format. Review it and change what you need before you print it.'],
      ['Drafts follow common Pakistani formats, such as a ', { text: 'rent agreement', href: SITE_HREFS.templates }, ' or an ', { text: 'affidavit', href: SITE_HREFS.templates }, '. For anything that will be signed and relied on, ask a lawyer to check the final version.'],
    ],
    label: 'Rent agreement',
    imageAlt: 'A laptop, an agreement on stamp paper, a rubber stamp and green sticky notes',
  },
  summarizer: {
    title: 'Summarize a judgment or contract',
    paragraphs: [
      ['Upload a judgment, contract or notice and get a short summary in plain words: what the document is about, what it decides or asks for, and the dates and parties that matter.'],
      ['It is the quickest way to see whether a long document is relevant before you read it in full. Read the full text for anything you plan to act on.'],
    ],
    label: 'One-page summary',
    imageAlt: 'A stack of judgment pages turning into a one-page summary card',
  },
  lawyers: {
    title: 'Talk to a lawyer',
    paragraphs: [
      ['Some questions need a person. Browse the ', { text: 'lawyer directory', href: SITE_HREFS.lawyers }, ' by expertise and city, read each profile, and book a consultation at a time that suits you.'],
      ['Bring the answer and sources from QanoonMate to the meeting, so the lawyer can start from the right section of the law.'],
    ],
    label: 'Verified lawyers',
    imageAlt: 'A lawyer in a black coat and white bands talking with a client in a bright office',
  },
};

const LEARN_MORE = 'Learn more';

export const HOME_FEATURES_COPY = {
  eyebrow: 'Features',
  title: 'What you can do with QanoonMate',
  description: 'Ask about the law, read it for free, draft documents, summarize long files and book a lawyer, all in one place.',
};

export const HOME_FEATURES_FOOTER_LINK: SiteLink = { label: 'See all features', href: SITE_HREFS.features };

export const HOME_FEATURE_ROWS: SiteZFoldRow[] = [
  { id: 'chat', title: FEATURE_COPY.chat.title, paragraphs: FEATURE_COPY.chat.paragraphs, label: FEATURE_COPY.chat.label, icon: 'message', image: { src: assetUrl("home/features-ask.webp"), alt: FEATURE_COPY.chat.imageAlt }, link: { label: LEARN_MORE, href: SITE_HREFS.legalAiChat } },
  { id: 'library', title: FEATURE_COPY.library.title, paragraphs: FEATURE_COPY.library.paragraphs, label: FEATURE_COPY.library.label, icon: 'book', image: { src: assetUrl("home/features-library.webp"), alt: FEATURE_COPY.library.imageAlt }, link: { label: LEARN_MORE, href: SITE_HREFS.acts } },
  { id: 'drafting', title: FEATURE_COPY.drafting.title, paragraphs: FEATURE_COPY.drafting.paragraphs, label: FEATURE_COPY.drafting.label, icon: 'file', image: { src: assetUrl("home/features-drafting.webp"), alt: FEATURE_COPY.drafting.imageAlt }, link: { label: LEARN_MORE, href: SITE_HREFS.legalDrafting } },
  { id: 'summarizer', title: FEATURE_COPY.summarizer.title, paragraphs: FEATURE_COPY.summarizer.paragraphs, label: FEATURE_COPY.summarizer.label, icon: 'scroll', image: { src: assetUrl("home/features-summarizer.webp"), alt: FEATURE_COPY.summarizer.imageAlt }, link: { label: LEARN_MORE, href: SITE_HREFS.documentSummarizer } },
  { id: 'lawyers', title: FEATURE_COPY.lawyers.title, paragraphs: FEATURE_COPY.lawyers.paragraphs, label: FEATURE_COPY.lawyers.label, icon: 'user', image: { src: assetUrl("home/features-lawyers.webp"), alt: FEATURE_COPY.lawyers.imageAlt }, link: { label: LEARN_MORE, href: SITE_HREFS.lawyers } },
];
