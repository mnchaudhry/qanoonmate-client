import type { ClosingQuestion } from './site-closing.types';

export const SITE_CLOSING_COPY = {
  title: 'Ask the question you have been putting off',
  body: 'Plain words are enough. The answer names the law it used, and reading that law is free.',
  cta: 'Ask a legal question',
  chatHref: '/chat',
};

export const CLOSING_QUESTIONS: ClosingQuestion[] = [
  { question: 'A cheque I was given bounced. What can I do?', law: 'Pakistan Penal Code, s. 489-F' },
  { question: 'The police will not register my FIR.', law: 'CrPC, s. 22-A' },
  { question: 'Can my landlord make me leave without notice?', law: 'Punjab Rented Premises Act, 2009' },
  { question: 'My haq mehr was never paid.', law: 'Family Courts Act, 1964' },
  { question: 'Someone keeps threatening me on WhatsApp.', law: 'PECA, 2016' },
  { question: 'When can an accused person get bail?', law: 'CrPC, s. 497' },
  { question: 'How do I register a company?', law: 'Companies Act, 2017' },
  { question: 'Do I have to file an income tax return?', law: 'Income Tax Ordinance, 2001' },
  { question: 'What are my fundamental rights?', law: 'Constitution, Articles 8 to 28' },
  { question: 'How much gratuity am I owed?', law: 'Standing Orders Ordinance, 1968' },
];

export const CLOSING_MARQUEE_SECONDS = 90;
