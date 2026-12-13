import type { CompareContent } from './compare.types';

export const CHATGPT_COMPARE: CompareContent = {
  slug: 'chatgpt',
  competitor: 'ChatGPT',
  seo: {
    title: 'QanoonMate vs ChatGPT for Pakistani law questions',
    description: 'How QanoonMate and ChatGPT compare for Pakistani legal questions: cited sections, a free law library, document summaries, drafting and booking a lawyer.',
  },
  hero: {
    crumb: 'QanoonMate vs ChatGPT',
    title: 'QanoonMate vs ChatGPT for Pakistani law',
    lead: 'Both can answer a legal question. Only one is built around Pakistani law and connects you with a lawyer here.',
    oursLine: 'Built for Pakistani law. Answers name the Act or judgment.',
    theirsLine: 'A general assistant for any topic, in any country.',
  },
  tableTitle: 'Side by side',
  rows: [
    { feature: 'Focus', ours: { mark: 'yes', note: 'Pakistani law only' }, theirs: { mark: 'partly', note: 'Any topic, any country' } },
    { feature: 'Names the Act, section or judgment', ours: { mark: 'yes', note: 'In every answer' }, theirs: { mark: 'partly', note: 'Only if you ask, and it may not be Pakistani law' } },
    { feature: 'Read the law itself', ours: { mark: 'yes', note: 'Free library of Acts and case laws' }, theirs: { mark: 'no', note: 'No law library' } },
    { feature: 'Summarize a judgment or contract', ours: { mark: 'yes', note: 'Facts, issues and holding' }, theirs: { mark: 'yes', note: 'General summary' } },
    { feature: 'Draft a legal document', ours: { mark: 'yes', note: 'Pakistani formats, such as notices and deeds' }, theirs: { mark: 'partly', note: 'General drafts' } },
    { feature: 'Book a verified lawyer', ours: { mark: 'yes', note: 'Lawyers across Pakistan' }, theirs: { mark: 'no', note: 'Not available' } },
    { feature: 'Pricing', ours: { mark: 'yes', note: 'Credits from $5, one-time' }, theirs: { mark: 'yes', note: 'Free plan and monthly plans' } },
  ],
  verdictTitle: 'Which one should you use?',
  pickOurs: {
    title: 'Use QanoonMate when',
    points: ['Your question is about Pakistani law', 'You need the exact section or judgment to check', 'You may need a lawyer for the next step'],
  },
  pickTheirs: {
    title: 'Use ChatGPT when',
    points: ['Your question is not about law', 'You need the law of another country', 'You want help with general writing'],
  },
  verdictImage: { src: '/home/features-ask.webp', alt: 'A hand holding a phone above an open law book' },
  cta: { label: 'Ask a legal question', href: '/chat' },
  faqTitle: 'Questions about QanoonMate and ChatGPT',
  faqs: [
    { question: 'Is ChatGPT accurate for Pakistani law?', answer: 'It can be right, but it is not built for Pakistani law and does not always say which law it used. Check any answer against the Act or judgment before relying on it.' },
    { question: 'Does QanoonMate use AI like ChatGPT?', answer: 'Yes, it uses AI to answer, but it is focused on Pakistani law and names the source it used so you can read it yourself.' },
    { question: 'Is QanoonMate free?', answer: 'Reading Acts, case laws and guides is free. Questions, summaries and drafts use credits, which you buy once in packages from $5.' },
    { question: 'Can either one replace a lawyer?', answer: 'No. Both give general information. For advice on your own case, book a lawyer through QanoonMate.' },
  ],
};
