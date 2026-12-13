import type { SiteFaqItem } from '../site-kit.types';

export const toFaqStructuredData = (items: SiteFaqItem[]) => ({
  '@type': 'FAQPage',
  mainEntity: items.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  })),
});
