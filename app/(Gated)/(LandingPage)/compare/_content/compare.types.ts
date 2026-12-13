export type CompareMark = "yes" | "no" | "partly";

export type CompareRow = { feature: string; ours: { mark: CompareMark; note: string }; theirs: { mark: CompareMark; note: string } };

export type ComparePick = { title: string; points: string[] };

export type CompareContent = {
  slug: string;
  competitor: string;
  seo: { title: string; description: string };
  hero: { crumb: string; title: string; lead: string; oursLine: string; theirsLine: string };
  tableTitle: string;
  rows: CompareRow[];
  verdictTitle: string;
  pickOurs: ComparePick;
  pickTheirs: ComparePick;
  verdictImage: { src: string; alt: string };
  cta: { label: string; href: string };
  faqTitle: string;
  faqs: { question: string; answer: string }[];
};

export type CompareHubCard = { title: string; body: string; href: string };

export type CompareHubContent = {
  seo: { title: string; description: string };
  title: string;
  lead: string;
  cardsTitle: string;
  cards: CompareHubCard[];
  faqTitle: string;
  faqs: { question: string; answer: string }[];
};
