export type GuideStep = { title: string; body: string };

export type GuideColumn = { kicker: string; label: string; why: string };

export type GuideContent = {
  slug: string;
  seo: { title: string; description: string };
  hero: { crumb: string; title: string; lead: string; image: { src: string; alt: string }; facts: { label: string; value: string }[] };
  stepsTitle: string;
  steps: GuideStep[];
  columnsTitle: string;
  columnsIntro: string;
  columns: GuideColumn[];
  checklistTitle: string;
  checklist: string[];
  related: { label: string; href: string }[];
  faqTitle: string;
  faqs: { question: string; answer: string }[];
};
