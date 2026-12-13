import type { FeaturePageContent } from "../../_components/site-kit/feature-page/feature-page.types";
import type { SiteBlogPost, SiteExploreLink, SiteFaqItem, SiteLink, SiteStep, SiteUseCase, SiteZFoldRow } from "../../_components/site-kit/site-kit.types";
import { SITE_HREFS } from "../../_components/site-links/site-links.constants";

const ASK_HREF = "/chat";

const HERO = {
  breadcrumbs: [
    { label: "Home", href: SITE_HREFS.home },
    { label: "Use cases", href: SITE_HREFS.useCases },
    { label: "Lawyers", href: SITE_HREFS.forLawyers },
  ] satisfies SiteLink[],
  title: "QanoonMate for lawyers in Pakistan",
  lead: "QanoonMate for lawyers names the section or the judgment before a hearing, so you can open that source and read it.",
  note: "This is not advice to your client. You read the wording, and you decide what to argue.",
  primary: { label: "Ask a legal question", href: ASK_HREF },
  secondary: { label: "Search case law", href: SITE_HREFS.caseLawSearch },
  image: { src: "/home/library-acts.webp", alt: "White shelves of green statute volumes beside an open book with a green ribbon" },
  example: {
    question: "Which section covers a dishonoured cheque?",
    paragraphs: [
      "The reply names Pakistan Penal Code, section 489-F. Open that section and read the wording before you cite it.",
      "If a judgment is the source, the reply names the case. Open the decision and read what the court wrote.",
    ],
    source: { label: "Pakistan Penal Code", href: SITE_HREFS.ppc },
  },
};

const ROWS: SiteZFoldRow[] = [
  {
    id: "section",
    title: "Name the section before you cite it",
    paragraphs: [
      ["Ask for the offence, the procedure or the article. The reply names the Act and the section."],
      [
        "Open it. A cheque question often lands on the ",
        { text: "Pakistan Penal Code", href: SITE_HREFS.ppc },
        ". A bail question often lands on the ",
        { text: "Code of Criminal Procedure", href: SITE_HREFS.crpc },
        ".",
      ],
    ],
    points: [["The Act and the section are named."], ["You read the wording."], ["You decide whether it fits the brief."]],
    image: { src: "/home/library-dict.webp", alt: "An open book with a green highlighter resting on a marked line" },
    link: { label: "Open the Penal Code", href: SITE_HREFS.ppc },
  },
  {
    id: "judgment",
    title: "Name the judgment, then open the decision",
    paragraphs: [
      ["Ask which decision covers the point. The reply names the case."],
      ["Open it in ", { text: "case law search", href: SITE_HREFS.caseLawSearch }, " and read the decision. A citation is a pointer to that text."],
    ],
    points: [["The case is named."], ["You read the decision."], ["You choose what to put in the brief."]],
    image: { src: "/home/cta-court.webp", alt: "Lawyers walking up the marble steps of a high court in the morning" },
    link: { label: "Search case law", href: SITE_HREFS.caseLawSearch },
  },
  {
    id: "summary",
    title: "A long judgment, shortened",
    paragraphs: [
      ["Paste a long decision into the ", { text: "summarizer", href: SITE_HREFS.documentSummarizer }, " when you need the holding before you read the full text."],
      ["The summary is shorter than the judgment. Read the decision before you rely on a line from the summary."],
    ],
    points: [["The summary is shorter than the source."], ["The decision is still the source."], ["A credit pays for the summary."]],
    image: { src: "/home/features-lawyers.webp", alt: "An advocate in a black coat talking with a client across a desk, a green plant by the window" },
  },
  {
    id: "client",
    title: "Advice to a client stays with you",
    paragraphs: [
      ["The chat explains what a section says. It does not tell your client what to do."],
      ["When the client needs advice on their facts, that advice is the opinion you give. The named section is the page you both can read."],
    ],
    points: [["The chat explains the wording."], ["Advice on the facts is yours."], ["The client can read the same section."]],
    image: { src: "/home/blog-fir.webp", alt: "A police station desk at night, a register open and a paper being handed over" },
    link: { label: "Find a lawyer", href: SITE_HREFS.lawyers },
  },
];

const STEPS: SiteStep[] = [
  {
    title: "Ask for the source",
    body: "Name the issue in plain words, or paste the question the client asked.",
    image: { src: "/home/how-ask.webp", alt: "An illustrated phone with an empty chat box and a green question mark" },
  },
  {
    title: "Read the page it names",
    body: "Open the section or the judgment and read the words.",
    image: { src: "/home/how-answer.webp", alt: "An illustrated answer card tagged with a section symbol beside an open law book" },
  },
  {
    title: "Cite what you have read",
    body: "Put the section in the brief only after you have read it.",
    image: { src: "/home/how-next.webp", alt: "An illustrated open book beside a lawyer meeting a client" },
  },
];

const USE_CASE_ITEMS: SiteUseCase[] = [
  {
    title: "Lawyers",
    body: "Ask for the section before a hearing, then open it and read the wording.",
    href: SITE_HREFS.forLawyers,
    image: { src: "/home/use-lawyers.webp", alt: "An advocate reviewing files on a laptop in a court bar room" },
  },
  {
    title: "Law students",
    body: "Ask which Act covers a class topic, then read that Act.",
    href: SITE_HREFS.forLawStudents,
    image: { src: "/home/use-students.webp", alt: "Two law students studying together with law books and a laptop" },
  },
  {
    title: "Businesses",
    body: "Ask what a contract, tax notice or company rule says, then read that rule.",
    href: SITE_HREFS.forBusinesses,
    image: { src: "/home/use-business.webp", alt: "A business owner reading a contract in her office" },
  },
  {
    title: "Families",
    body: "Ask about a cheque, a rent dispute or a police matter, then read the section.",
    href: SITE_HREFS.forIndividuals,
    image: { src: "/home/use-individuals.webp", alt: "A father and his daughter going through property papers at home" },
  },
];

const FAQ_ITEMS: SiteFaqItem[] = [
  { question: "Can I cite the chat in a brief?", answer: "Cite the statute or the judgment. The chat only names that source. Read it before you cite it." },
  { question: "Does a credit pay for reading an Act?", answer: "No. Reading an Act or a judgment is free. A credit pays for the AI answer, summary or draft." },
  { question: "Will it tell my client what to file?", answer: "No. It explains the section. The advice on what to file is yours." },
  { question: "Can I paste a judgment?", answer: "Yes, into the summarizer. Read the decision itself before you rely on the summary." },
  { question: "Which criminal statutes are in the library?", answer: "The Pakistan Penal Code and the Code of Criminal Procedure each have their own page, with the sections people ask about." },
  { question: "Is this a substitute for a law report?", answer: "No. When the reply names a case, open that decision and read it." },
];

const POSTS: SiteBlogPost[] = [
  {
    href: "/blogs/how-to-read-case-citations",
    topic: "Citations",
    title: "How to read a Pakistani case citation",
    excerpt: "What the letters in a citation stand for, so you can find the judgment the answer named.",
    image: { src: "/home/features-library.webp", alt: "A woman in a library reading on a tablet, law books on the shelves behind her" },
  },
  {
    href: "/blogs/what-is-an-fir",
    topic: "FIR",
    title: "What is an FIR and how to register one",
    excerpt: "What an FIR is, and the section of the Code of Criminal Procedure that covers it.",
    image: { src: "/home/library-guides.webp", alt: "An illustrated path of five steps leading to a courthouse and a signed paper" },
  },
  {
    href: "/blogs/law-sections-list-in-pakistan",
    topic: "Sections",
    title: "Common law sections in Pakistan, explained",
    excerpt: "A short list of sections people ask about, each one linked to the Act it sits in.",
    image: { src: "/home/library-templates.webp", alt: "Illustrated letters and a certificate held with green paper clips" },
  },
];

const EXPLORE: SiteExploreLink[] = [
  {
    title: "Ask a legal question",
    body: "Name the issue and read the section the reply cites.",
    href: SITE_HREFS.legalAiChat,
    image: { src: "/home/features-ask.webp", alt: "An illustrated phone with a question, a green reply, a law book and a small set of scales" },
  },
  {
    title: "Search case law",
    body: "Open the judgment the reply named.",
    href: SITE_HREFS.caseLawSearch,
    image: { src: "/home/features-summarizer.webp", alt: "A stack of judgment pages turning into a one-page summary card" },
  },
  {
    title: "Pakistan Penal Code",
    body: "Sections 489-F, 420, 506 and the rest of the Code.",
    href: SITE_HREFS.ppc,
    image: { src: "/home/blog-gratuity.webp", alt: "A factory worker shaking hands with a woman who is handing him an envelope" },
  },
  {
    title: "Summarize a judgment",
    body: "A shorter note, then the decision itself.",
    href: SITE_HREFS.documentSummarizer,
    image: { src: "/features/legal-ai-chat/hero.webp", alt: "A woman reading a green chat reply on her phone, beside a law book with a green ribbon" },
  },
];

export const FOR_LAWYERS = {
  slug: "lawyers",
  path: SITE_HREFS.forLawyers,
  title: "QanoonMate for lawyers in Pakistan",
  description: "Lawyers ask QanoonMate for the section or judgment, then open that source and read it before they cite it. Reading the law is free.",
  sectionId: "lawyers",
  analyticsSection: "use_lawyers_cta",
  hero: HERO,
  zFold: {
    eyebrow: "In chambers",
    title: "Find the source, then read it yourself",
    description: "Use the chat to name the page. Use the library to read the page. The argument is still yours.",
    footerLink: { label: "See all use cases", href: SITE_HREFS.useCases } satisfies SiteLink,
  },
  rows: ROWS,
  howItWorks: { eyebrow: "How it works", title: "Three steps before you cite a section", description: "Ask, open the source, then decide what belongs in the brief." },
  steps: STEPS,
  useCases: {
    eyebrow: "Who it is for",
    title: "Other people who use the same library",
    description: "Students, businesses and families ask different questions. The statutes are the same.",
    linkLabel: "Open the page",
  },
  useCaseItems: USE_CASE_ITEMS,
  cta: {
    title: "Ask for the section before the hearing",
    body: "The reply names the Act or the judgment. You open it and read it. That reading is free.",
    primary: { label: "Ask a legal question", href: ASK_HREF } satisfies SiteLink,
    secondary: { label: "Search case law", href: SITE_HREFS.caseLawSearch } satisfies SiteLink,
    image: { src: "/home/features-drafting.webp", alt: "A laptop, an agreement on stamp paper, a rubber stamp and green sticky notes" },
  },
  pricing: { eyebrow: "Pricing", title: "Reading the law is free", description: "A credit is used when the AI writes an answer, a summary or a draft. Opening the statute does not use a credit." },
  faq: { eyebrow: "FAQ", title: "Questions from lawyers", description: "What the chat names, what you still read, and what stays your advice." },
  faqItems: FAQ_ITEMS,
  blog: { title: "Guides for reading a section and a citation", description: "Citations, FIRs and the sections advocates are asked about." },
  posts: POSTS,
  exploreTitle: "The Penal Code, case law, summaries and the chat",
  explore: EXPLORE,
} satisfies FeaturePageContent;
