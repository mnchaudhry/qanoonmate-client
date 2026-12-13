import type { UseCaseContent } from './use-cases.types';

export const LAWYERS_USE_CASE: UseCaseContent = {
  slug: 'lawyers',
  seo: {
    title: 'QanoonMate for lawyers in Pakistan: research, drafts, clients',
    description: 'How Pakistani lawyers use QanoonMate to find sections and judgments, summarize long orders, draft notices and get new clients through the lawyer directory.',
  },
  hero: {
    crumb: 'Lawyers',
    eyebrow: 'For lawyers',
    title: 'Spend less time searching and more time on the case',
    lead: 'Find the section, read the judgment and start the draft in one place. Then list your practice so clients can book you.',
    primary: { label: 'Create a free account', href: '/auth/sign-up' },
    secondary: { label: 'See pricing', href: '/pricing' },
    image: { src: '/home/use-lawyers.webp', alt: 'An advocate working on a laptop in a busy district court bar room' },
    badge: { label: 'Cited in the answer', value: 'Section 489-F, Pakistan Penal Code' },
  },
  tasksTitle: 'Four jobs QanoonMate takes off your desk',
  tasks: [
    {
      title: 'Find the right section',
      body: 'Ask in plain words and get an answer that names the Act and section, with a link to read it in full.',
      link: { label: 'Legal AI chat', href: '/features/legal-ai-chat' },
      image: { src: '/home/features-ask.webp', alt: 'A hand holding a phone above an open law book' },
    },
    {
      title: 'Read long judgments faster',
      body: 'Upload an order or judgment and get the facts, the issues and the holding on one page.',
      link: { label: 'Document summarizer', href: '/features/document-summarizer' },
      image: { src: '/home/features-summarizer.webp', alt: 'A thick judgment next to a one-page summary' },
    },
    {
      title: 'Start drafts from your details',
      body: 'Get a first draft of a legal notice, affidavit or agreement, then edit it in your own words.',
      link: { label: 'Legal drafting', href: '/features/legal-drafting' },
      image: { src: '/home/features-drafting.webp', alt: 'A stamp-paper agreement being filled in with a pen' },
    },
    {
      title: 'Check the case law',
      body: 'Search judgments by topic, court or citation before you file or argue.',
      link: { label: 'Case law search', href: '/features/case-law-search' },
      image: { src: '/home/library-case.webp', alt: 'Shelves of bound law reports' },
    },
  ],
  join: {
    eyebrow: 'Lawyer directory',
    title: 'Get clients who already know what they need',
    body: 'People who ask QanoonMate a question can book a verified lawyer for the next step. List your practice and set your own terms.',
    points: ['Set your own hourly rate', 'Take fixed-price work such as drafts and case reviews', 'Meet clients by chat, call or video'],
    cta: { label: 'Join as a lawyer', href: '/auth/sign-up' },
    image: { src: '/home/features-lawyers.webp', alt: 'A lawyer in a black coat meeting a client across a desk' },
  },
  faqTitle: 'Questions from lawyers',
  faqs: [
    { question: 'Can I rely on QanoonMate answers in court?', answer: 'Use them as a starting point. Every answer names the Act, section or judgment it used, so you can read the source and check it before you rely on it.' },
    { question: 'How much does it cost for a lawyer?', answer: 'Reading Acts, case laws and guides is free. Questions, summaries and drafts use credits, which you buy once in packages from $5.' },
    { question: 'How do I get listed in the lawyer directory?', answer: 'Create an account, choose the lawyer profile and add your practice areas, city and rates. Clients can then find and book you.' },
    { question: 'Who sets the price for a consultation?', answer: 'You do. You set your hourly rate, and you agree a fixed price with the client before any fixed-price work starts.' },
  ],
};
