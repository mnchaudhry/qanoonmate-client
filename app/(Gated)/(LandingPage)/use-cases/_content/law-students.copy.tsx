import type { FeaturePageContent } from "../../_components/site-kit/feature-page/feature-page.types";
import type { SiteBlogPost, SiteExploreLink, SiteFaqItem, SiteLink, SiteStep, SiteUseCase, SiteZFoldRow } from "../../_components/site-kit/site-kit.types";
import { SITE_HREFS } from "../../_components/site-links/site-links.constants";

const ASK_HREF = "/chat";

const HERO = {
  breadcrumbs: [
    { label: "Home", href: SITE_HREFS.home },
    { label: "Use cases", href: SITE_HREFS.useCases },
    { label: "Law students", href: SITE_HREFS.forLawStudents },
  ] satisfies SiteLink[],
  title: "QanoonMate for law students",
  lead: "QanoonMate for law students names the Act or the judgment behind a class topic, so you can open that source and read it.",
  note: "The chat is a way into the statute. It is not a set of notes you can submit as your own work.",
  primary: { label: "Ask a legal question", href: ASK_HREF },
  secondary: { label: "Read the Constitution", href: SITE_HREFS.constitution },
  image: { src: "/home/library-dict.webp", alt: "An open book with a green highlighter resting on a marked line" },
  example: {
    question: "Which articles cover a writ in the High Court?",
    paragraphs: [
      "The reply points you to the Constitution. Article 199 is the usual starting article for a High Court writ.",
      "Open the Constitution and read the article. The chat is a pointer. The article is the text.",
    ],
    source: { label: "Constitution of Pakistan", href: SITE_HREFS.constitution },
  },
};

const ROWS: SiteZFoldRow[] = [
  {
    id: "topic",
    title: "Ask about the topic from class",
    paragraphs: [
      ["Type the topic in plain words. Fundamental rights, a contract, a company, or a criminal offence."],
      ["The reply names the Act. Open the ", { text: "Constitution", href: SITE_HREFS.constitution }, ", the ", { text: "Contract Act", href: SITE_HREFS.contractAct }, ", or the Code it names."],
    ],
    points: [["Plain words are enough."], ["The Act is named."], ["You read the article or the section."]],
    image: { src: "/home/cta-court.webp", alt: "Lawyers walking up the marble steps of a high court in the morning" },
    link: { label: "Open the Constitution", href: SITE_HREFS.constitution },
  },
  {
    id: "citation",
    title: "Read the citation, then the judgment",
    paragraphs: [
      ["When the reply names a case, the letters in the citation tell you which report it is in."],
      ["Open the decision in ", { text: "case law", href: SITE_HREFS.caseLaws }, " and read it. Quoting the chat is not quoting the court."],
    ],
    points: [["The case is named."], ["You open the decision."], ["The court's words are the source."]],
    image: { src: "/home/features-lawyers.webp", alt: "An advocate in a black coat talking with a client across a desk, a green plant by the window" },
    link: { label: "Search case law", href: SITE_HREFS.caseLawSearch },
  },
  {
    id: "procedure",
    title: "Procedure has its own Codes",
    paragraphs: [
      [
        "A civil suit question often belongs in the ",
        { text: "Code of Civil Procedure", href: SITE_HREFS.cpc },
        ". A criminal case question often belongs in the ",
        { text: "Code of Criminal Procedure", href: SITE_HREFS.crpc },
        ".",
      ],
      ["The reply should say which Code. Open that Code and read the section, including any illustration under it."],
    ],
    points: [["Civil and criminal procedure are different Codes."], ["Illustrations sit under the section."], ["Read them with the section."]],
    image: { src: "/home/blog-fir.webp", alt: "A police station desk at night, a register open and a paper being handed over" },
  },
  {
    id: "exam",
    title: "Read the statute before the exam",
    paragraphs: [
      ["A summary can shorten a long article. The article is still the text the exam is about."],
      ["Use the ", { text: "summarizer", href: SITE_HREFS.documentSummarizer }, " to see the shape of a chapter, then go back and read the chapter."],
    ],
    points: [["The summary is shorter than the Act."], ["The Act is what you are examined on."], ["A credit pays for the summary."]],
    image: { src: "/home/features-drafting.webp", alt: "A laptop, an agreement on stamp paper, a rubber stamp and green sticky notes" },
    link: { label: "Open the summarizer", href: SITE_HREFS.documentSummarizer },
  },
];

const STEPS: SiteStep[] = [
  {
    title: "Ask about the topic",
    body: "Use the words from class. You do not need the article number yet.",
    image: { src: "/home/how-ask.webp", alt: "An illustrated phone with an empty chat box and a green question mark" },
  },
  {
    title: "Open the Act it names",
    body: "Read the article or the section on its own page.",
    image: { src: "/home/how-answer.webp", alt: "An illustrated answer card tagged with a section symbol beside an open law book" },
  },
  {
    title: "Read the judgment if one is named",
    body: "The decision is the source. The chat only points at it.",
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
  { question: "Can I submit the chat as my assignment?", answer: "No. The chat names a source. Your writing has to come from reading that source." },
  { question: "Do I need the section number first?", answer: "No. Ask about the topic. The reply names the section, and you open it." },
  { question: "Is reading the Constitution free?", answer: "Yes. Opening an Act or a judgment does not use a credit." },
  { question: "What if the reply names a case?", answer: "Open that judgment and read the decision. A citation is the address of the case." },
  { question: "Which Codes cover procedure?", answer: "The Code of Civil Procedure for civil suits, and the Code of Criminal Procedure for criminal cases." },
  { question: "Does this replace a textbook?", answer: "No. It points you at the statute and the judgment. Read those." },
];

const POSTS: SiteBlogPost[] = [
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
  {
    href: "/blogs/filer-vs-non-filer",
    topic: "Tax",
    title: "Filer vs non-filer in Pakistan",
    excerpt: "What the active taxpayer list is, and where the Income Tax Ordinance covers the return.",
    image: { src: "/home/features-ask.webp", alt: "An illustrated phone with a question, a green reply, a law book and a small set of scales" },
  },
];

const EXPLORE: SiteExploreLink[] = [
  {
    title: "Constitution of Pakistan",
    body: "The articles, including 199, on their own pages.",
    href: SITE_HREFS.constitution,
    image: { src: "/home/features-summarizer.webp", alt: "A stack of judgment pages turning into a one-page summary card" },
  },
  {
    title: "Ask a legal question",
    body: "Start from the topic and open the Act it names.",
    href: SITE_HREFS.legalAiChat,
    image: { src: "/home/blog-gratuity.webp", alt: "A factory worker shaking hands with a woman who is handing him an envelope" },
  },
  {
    title: "Search case law",
    body: "Open the judgment behind a citation.",
    href: SITE_HREFS.caseLawSearch,
    image: { src: "/features/legal-ai-chat/hero.webp", alt: "A woman reading a green chat reply on her phone, beside a law book with a green ribbon" },
  },
  {
    title: "Code of Civil Procedure",
    body: "The Code for how a civil suit moves.",
    href: SITE_HREFS.cpc,
    image: { src: "/home/library-acts.webp", alt: "White shelves of green statute volumes beside an open book with a green ribbon" },
  },
];

export const FOR_LAW_STUDENTS = {
  slug: "law-students",
  path: SITE_HREFS.forLawStudents,
  title: "QanoonMate for law students",
  description: "Law students ask which Act or judgment covers a class topic, then open that source and read it. Reading the statute is free.",
  sectionId: "law-students",
  analyticsSection: "use_students_cta",
  hero: HERO,
  zFold: {
    eyebrow: "For class",
    title: "Start from the topic, then read the Act",
    description: "You do not need the section number to begin. You do need to read the section the reply names.",
    footerLink: { label: "See all use cases", href: SITE_HREFS.useCases } satisfies SiteLink,
  },
  rows: ROWS,
  howItWorks: { eyebrow: "How it works", title: "From a class topic to the statute", description: "Ask, open the Act, and read the words the course is actually about." },
  steps: STEPS,
  useCases: {
    eyebrow: "Who it is for",
    title: "Lawyers and others use the same Acts",
    description: "The library is the one advocates read. The student page is the way in from a class topic.",
    linkLabel: "Open the page",
  },
  useCaseItems: USE_CASE_ITEMS,
  cta: {
    title: "Ask about the topic from today's class",
    body: "The reply names the Act or the judgment. Open it and read it. That reading is free.",
    primary: { label: "Ask a legal question", href: ASK_HREF } satisfies SiteLink,
    secondary: { label: "Read the Constitution", href: SITE_HREFS.constitution } satisfies SiteLink,
    image: { src: "/home/features-library.webp", alt: "A woman in a library reading on a tablet, law books on the shelves behind her" },
  },
  pricing: { eyebrow: "Pricing", title: "Reading the law is free", description: "A credit is used when the AI writes an answer, a summary or a draft. Opening the statute does not use a credit." },
  faq: { eyebrow: "FAQ", title: "Questions from law students", description: "What you can ask, and what you still have to read." },
  faqItems: FAQ_ITEMS,
  blog: { title: "Guides for reading a citation and a section", description: "How a citation is written, and the sections courses return to." },
  posts: POSTS,
  exploreTitle: "The Constitution, the chat, case law and summaries",
  explore: EXPLORE,
} satisfies FeaturePageContent;
