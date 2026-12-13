import type { FeaturePageContent } from "../../_components/site-kit/feature-page/feature-page.types";
import type { SiteBlogPost, SiteExploreLink, SiteFaqItem, SiteLink, SiteStep, SiteUseCase, SiteZFoldRow } from "../../_components/site-kit/site-kit.types";
import { SITE_HREFS } from "../../_components/site-links/site-links.constants";

const ASK_HREF = "/chat";

const HERO = {
  breadcrumbs: [
    { label: "Home", href: SITE_HREFS.home },
    { label: "Use cases", href: SITE_HREFS.useCases },
    { label: "Families", href: SITE_HREFS.forIndividuals },
  ] satisfies SiteLink[],
  title: "QanoonMate for families and individuals",
  lead: "QanoonMate for families names the section behind a cheque, a rent dispute, a nikah or a police matter, so you can read that section.",
  note: "This is not legal advice on your case. When the question is about your own facts, book a lawyer and take the named section with you.",
  primary: { label: "Ask a legal question", href: ASK_HREF },
  secondary: { label: "Find a lawyer", href: SITE_HREFS.lawyers },
  image: { src: "/home/features-lawyers.webp", alt: "An advocate in a black coat talking with a client across a desk, a green plant by the window" },
  example: {
    question: "What does the law say if a cheque I was given bounces?",
    paragraphs: [
      "The reply names Pakistan Penal Code, section 489-F. Open that section and read the wording.",
      "The chat does not tell you whether to file a case. A lawyer can advise on your cheque.",
    ],
    source: { label: "Pakistan Penal Code", href: SITE_HREFS.ppc },
  },
};

const ROWS: SiteZFoldRow[] = [
  {
    id: "cheque",
    title: "A cheque that bounced",
    paragraphs: [
      ["Ask what the law says. The reply names ", { text: "Pakistan Penal Code", href: SITE_HREFS.ppc }, " section 489-F when that is the section."],
      ["Open it and read the wording, including the punishment the section sets. The punishment shown is the maximum. The court decides the sentence."],
    ],
    points: [["The section is named."], ["You read the wording."], ["The chat does not file the case."]],
    image: { src: "/home/blog-fir.webp", alt: "A police station desk at night, a register open and a paper being handed over" },
    link: { label: "Open the Penal Code", href: SITE_HREFS.ppc },
  },
  {
    id: "police",
    title: "A visit to a police station",
    paragraphs: [
      ["An FIR is covered by the ", { text: "Code of Criminal Procedure", href: SITE_HREFS.crpc }, ". Ask, then open the section the reply names."],
      ["Bail and the procedure after arrest sit in that Code as well. Read the section. For your own case, book a ", { text: "lawyer", href: SITE_HREFS.lawyers }, "."],
    ],
    points: [["The procedure section is named."], ["You read it yourself."], ["Your own case needs a lawyer."]],
    image: { src: "/home/features-drafting.webp", alt: "A laptop, an agreement on stamp paper, a rubber stamp and green sticky notes" },
    link: { label: "Open the Code of Criminal Procedure", href: SITE_HREFS.crpc },
  },
  {
    id: "home",
    title: "Rent, property and family papers",
    paragraphs: [
      ["A rent dispute can raise the contract and the tenancy paper. Ask, then read the section and the ", { text: "draft", href: SITE_HREFS.legalDrafting }, " only as a starting paper."],
      ["Inheritance questions can start from the calculator and the statute it rests on. Read that statute. A family settlement still needs advice on your own heirs."],
    ],
    points: [["The paper and the Act are both named."], ["A draft is something you read before you sign."], ["Heirs and shares depend on your facts."]],
    image: { src: "/home/features-library.webp", alt: "A woman in a library reading on a tablet, law books on the shelves behind her" },
    link: { label: "Open drafting", href: SITE_HREFS.legalDrafting },
  },
  {
    id: "lawyer",
    title: "Take the named section to a lawyer",
    paragraphs: [
      ["When the question is about your own case, the next step is a ", { text: "lawyer", href: SITE_HREFS.lawyers }, "."],
      ["Take the reply and the section it named. The lawyer starts from that page, and the advice on your facts is theirs."],
    ],
    points: [["The chat explains the section."], ["The lawyer advises on your facts."], ["You can book from the lawyers page."]],
    image: { src: "/home/library-guides.webp", alt: "An illustrated path of five steps leading to a courthouse and a signed paper" },
    link: { label: "Find a lawyer", href: SITE_HREFS.lawyers },
  },
];

const STEPS: SiteStep[] = [
  {
    title: "Ask in plain words",
    body: "A cheque, the landlord, a nikah, or a police station.",
    image: { src: "/home/how-ask.webp", alt: "An illustrated phone with an empty chat box and a green question mark" },
  },
  {
    title: "Read the section it names",
    body: "Open that page. Reading it is free.",
    image: { src: "/home/how-answer.webp", alt: "An illustrated answer card tagged with a section symbol beside an open law book" },
  },
  { title: "Book a lawyer for your own case", body: "Take the named section to the meeting.", image: { src: "/home/how-next.webp", alt: "An illustrated open book beside a lawyer meeting a client" } },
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
  { question: "Is this legal advice on my case?", answer: "No. It explains the section it names. Advice on your facts comes from a lawyer you book." },
  { question: "Do I pay to read the section?", answer: "No. Reading a statute is free. A credit pays for the AI answer." },
  { question: "Can it tell me if I should file a case?", answer: "No. It shows what the section says. A lawyer can advise on filing." },
  { question: "What if the police have asked me to come in?", answer: "Read the Code of Criminal Procedure section the reply names, and book a lawyer for your own matter." },
  { question: "Can I ask in ordinary words?", answer: "Yes. You do not need the name of an Act to start." },
  { question: "Will it draft a paper for me?", answer: "A draft follows the usual format. Read it before you sign it. It is not advice on your facts." },
];

const POSTS: SiteBlogPost[] = [
  {
    href: "/blogs/filer-vs-non-filer",
    topic: "Tax",
    title: "Filer vs non-filer in Pakistan",
    excerpt: "What the active taxpayer list is, and where the Income Tax Ordinance covers the return.",
    image: { src: "/home/features-ask.webp", alt: "An illustrated phone with a question, a green reply, a law book and a small set of scales" },
  },
  {
    href: "/blogs/agreement-to-sell-vs-sale-deed",
    topic: "Property",
    title: "Agreement to sell vs sale deed",
    excerpt: "How an agreement to sell differs from the deed that transfers the property.",
    image: { src: "/home/features-summarizer.webp", alt: "A stack of judgment pages turning into a one-page summary card" },
  },
  {
    href: "/blogs/cheque-bounce-case",
    topic: "Cheques",
    title: "Cheque bounce case in Pakistan: what to do",
    excerpt: "What section 489-F of the Pakistan Penal Code covers when a cheque is dishonoured.",
    image: { src: "/home/blog-gratuity.webp", alt: "A factory worker shaking hands with a woman who is handing him an envelope" },
  },
];

const EXPLORE: SiteExploreLink[] = [
  {
    title: "Ask a legal question",
    body: "Start in plain words and open the section it names.",
    href: SITE_HREFS.legalAiChat,
    image: { src: "/features/legal-ai-chat/hero.webp", alt: "A woman reading a green chat reply on her phone, beside a law book with a green ribbon" },
  },
  {
    title: "Pakistan Penal Code",
    body: "The criminal sections, including 489-F.",
    href: SITE_HREFS.ppc,
    image: { src: "/home/library-acts.webp", alt: "White shelves of green statute volumes beside an open book with a green ribbon" },
  },
  {
    title: "Code of Criminal Procedure",
    body: "FIRs, bail and the steps after a report.",
    href: SITE_HREFS.crpc,
    image: { src: "/home/library-dict.webp", alt: "An open book with a green highlighter resting on a marked line" },
  },
  {
    title: "Find a lawyer",
    body: "Book a lawyer and take the named section with you.",
    href: SITE_HREFS.lawyers,
    image: { src: "/home/cta-court.webp", alt: "Lawyers walking up the marble steps of a high court in the morning" },
  },
];

export const FOR_INDIVIDUALS = {
  slug: "individuals",
  path: SITE_HREFS.forIndividuals,
  title: "QanoonMate for families and individuals",
  description: "Families ask about a cheque, rent, a nikah or a police matter. The reply names the section, and you read it. Your own case needs a lawyer.",
  sectionId: "individuals",
  analyticsSection: "use_individuals_cta",
  hero: HERO,
  zFold: {
    eyebrow: "Everyday questions",
    title: "A cheque, rent, a nikah, or the police",
    description: "Ask in plain words. The reply names a section. You read that section, and you book a lawyer when it is your case.",
    footerLink: { label: "See all use cases", href: SITE_HREFS.useCases } satisfies SiteLink,
  },
  rows: ROWS,
  howItWorks: {
    eyebrow: "How it works",
    title: "Ask, read the section, then decide",
    description: "You do not need a section number. You do need to read the section, and you need a lawyer for your own case.",
  },
  steps: STEPS,
  useCases: {
    eyebrow: "Who it is for",
    title: "Lawyers and businesses use the same library",
    description: "The section a family reads is the section a lawyer cites. The pages differ in the question you start with.",
    linkLabel: "Open the page",
  },
  useCaseItems: USE_CASE_ITEMS,
  cta: {
    title: "Ask about the problem in plain words",
    body: "The reply names the section. You read it free. A lawyer advises when the case is yours.",
    primary: { label: "Ask a legal question", href: ASK_HREF } satisfies SiteLink,
    secondary: { label: "Find a lawyer", href: SITE_HREFS.lawyers } satisfies SiteLink,
    image: { src: "/home/library-templates.webp", alt: "Illustrated letters and a certificate held with green paper clips" },
  },
  pricing: { eyebrow: "Pricing", title: "Reading the law is free", description: "A credit is used when the AI writes an answer, a summary or a draft. Opening the statute does not use a credit." },
  faq: { eyebrow: "FAQ", title: "Questions from families", description: "What the chat will explain, and when you still need a lawyer." },
  faqItems: FAQ_ITEMS,
  blog: { title: "Guides families ask for next", description: "An FIR, a dishonoured cheque, and what free answers can and cannot do." },
  posts: POSTS,
  exploreTitle: "The Penal Code, criminal procedure, a lawyer and the chat",
  explore: EXPLORE,
} satisfies FeaturePageContent;
