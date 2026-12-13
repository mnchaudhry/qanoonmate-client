import type { FaqItem } from './home-faq.types';

export const FAQ_COPY = {
  eyebrow: 'Questions',
  title: 'Questions people ask about QanoonMate',
  description: 'Short answers about what QanoonMate does, what is free and when to talk to a lawyer.',
  helpTitle: 'Still have a question?',
  helpText: 'Ask QanoonMate about the law, or write to us about your account.',
  ask: 'Ask a legal question',
  email: 'Email us',
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What is QanoonMate?',
    answer: 'A legal companion for Pakistan. It answers questions about Pakistani law and names the Act or judgment each answer relies on. You can also read Acts, judgments, guides and templates for free, summarize long documents, draft documents and book a consultation with a lawyer.',
  },
  {
    question: 'Is reading the law free?',
    answer: 'Yes. Acts, case laws, guides, templates and the legal dictionary are free to read. Credits are only used when you ask a question, summarize a document or draft one.',
  },
  {
    question: 'Which laws can I read?',
    answer: 'Acts in the library such as the Pakistan Penal Code, the Code of Criminal Procedure, the Code of Civil Procedure and the Constitution, along with judgments of the Supreme Court and the High Courts. Each section and judgment has its own page.',
  },
  {
    question: 'How do credits work?',
    answer: 'You buy a package of credits once and spend them on answers, summaries and drafts. The pricing page lists the current packages.',
  },
  {
    question: 'Does QanoonMate replace a lawyer?',
    answer: 'No. Answers explain what the law says; they are not advice on your own case. When you need advice on your situation, book a consultation with a lawyer on QanoonMate.',
  },
  {
    question: 'How do I know an answer is correct?',
    answer: 'Every answer names the section or judgment it is based on, and each source opens on its own page so you can read the exact wording yourself.',
  },
  {
    question: 'Can lawyers join QanoonMate?',
    answer: 'Yes. Lawyers can create a profile, list their practice areas and city, and take consultation bookings from clients.',
  },
  {
    question: 'Can I use QanoonMate on my phone?',
    answer: 'Yes. QanoonMate runs in the browser, so you can ask questions, read the law and book a lawyer from your phone without installing anything.',
  },
];
