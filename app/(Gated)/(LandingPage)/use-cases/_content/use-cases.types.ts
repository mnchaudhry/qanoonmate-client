export type UseCaseImage = { src: string; alt: string };

export type UseCaseTask = {
  title: string;
  body: string;
  link: { label: string; href: string };
  image: UseCaseImage;
};

export type UseCaseFaq = { question: string; answer: string };

export type UseCaseContent = {
  slug: string;
  seo: { title: string; description: string };
  hero: { crumb: string; eyebrow: string; title: string; lead: string; primary: { label: string; href: string }; secondary: { label: string; href: string }; image: UseCaseImage; badge: { label: string; value: string } };
  tasksTitle: string;
  tasks: UseCaseTask[];
  join: { eyebrow: string; title: string; body: string; points: string[]; cta: { label: string; href: string }; image: UseCaseImage };
  faqTitle: string;
  faqs: UseCaseFaq[];
};
