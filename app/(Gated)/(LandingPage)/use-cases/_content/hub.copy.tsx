import type { FeaturePageContent } from "../../_components/site-kit/feature-page/feature-page.types";
import type { SiteBlogPost, SiteExploreLink, SiteFaqItem, SiteLink, SiteStep, SiteUseCase, SiteZFoldRow } from "../../_components/site-kit/site-kit.types";
import { SITE_HREFS } from "../../_components/site-links/site-links.constants";

const ASK_HREF = "/chat";

const HERO = {
  breadcrumbs: [
    { label: "Home", href: SITE_HREFS.home },
    { label: "Use cases", href: SITE_HREFS.useCases },
  ] satisfies SiteLink[],
  title: "Lawyers, students, businesses and families",
  lead: "QanoonMate is for lawyers, law students, businesses and families who need a Pakistani statute or judgment named in plain words.",
  note: "Reading the law is free. A credit pays for the AI answer. The answer is not legal advice on your own case.",
  primary: { label: "Ask a legal question", href: ASK_HREF },
  secondary: { label: "Read the law", href: SITE_HREFS.acts },
  image: { src: "/features/legal-ai-chat/hero.webp", alt: "A woman reading a green chat reply on her phone, beside a law book with a green ribbon" },
  example: {
    question: "Which page should I open?",
    paragraphs: [
      "Open the lawyers page before a hearing, the students page for class, the businesses page for a contract or a tax notice, and the families page for a cheque, rent or a police matter.",
      "Each page starts the same way. You ask, the reply names the source, and you open that source and read it.",
    ],
    source: { label: "Ask a legal question", href: SITE_HREFS.legalAiChat },
  },
};

const ROWS: SiteZFoldRow[] = [
  {
    id: "lawyers",
    title: "Lawyers, before a hearing",
    paragraphs: [
      [
        "Ask for the section or the judgment, then open it in the ",
        { text: "Pakistan Penal Code", href: SITE_HREFS.ppc },
        " or in ",
        { text: "case law", href: SITE_HREFS.caseLaws },
        " and read it before you cite it.",
      ],
      ["The chat does not replace the advice you give a client. It names the source so you can start from the wording."],
    ],
    points: [["The section is named."], ["You read it yourself."], ["Advice to a client stays yours."]],
    image: { src: "/home/library-acts.webp", alt: "White shelves of green statute volumes beside an open book with a green ribbon" },
    link: { label: "For lawyers", href: SITE_HREFS.forLawyers },
  },
  {
    id: "students",
    title: "Law students, for class",
    paragraphs: [
      ["Ask which Act covers the topic, then open the ", { text: "Constitution", href: SITE_HREFS.constitution }, " or the Code the reply names."],
      ["A citation in the answer is a pointer. Open the judgment and read what the court wrote."],
    ],
    points: [["Start from the topic, not a section number."], ["The Act opens in the library."], ["Read the judgment the reply names."]],
    image: { src: "/home/library-dict.webp", alt: "An open book with a green highlighter resting on a marked line" },
    link: { label: "For law students", href: SITE_HREFS.forLawStudents },
  },
  {
    id: "business",
    title: "Businesses, for a contract or a notice",
    paragraphs: [
      ["Ask what the ", { text: "Contract Act", href: SITE_HREFS.contractAct }, " or the ", { text: "Companies Act", href: SITE_HREFS.companiesAct }, " says about the paper in front of you."],
      ["A draft of a rent agreement or a notice is a starting paper. Read it before you sign it or send it."],
    ],
    points: [["The Act is named."], ["Reading it is free."], ["A credit pays for a draft."]],
    image: { src: "/home/cta-court.webp", alt: "Lawyers walking up the marble steps of a high court in the morning" },
    link: { label: "For businesses", href: SITE_HREFS.forBusinesses },
  },
  {
    id: "families",
    title: "Families, for a cheque, rent or the police",
    paragraphs: [
      ["Ask in plain words. A bounced cheque, a landlord, or a visit to a police station."],
      [
        "The reply can name ",
        { text: "section 489-F", href: SITE_HREFS.ppc },
        " or a section of the ",
        { text: "Code of Criminal Procedure", href: SITE_HREFS.crpc },
        ". Open that section and read it. For your own case, book a ",
        { text: "lawyer", href: SITE_HREFS.lawyers },
        ".",
      ],
    ],
    points: [["Plain words are enough."], ["The section opens on its own page."], ["Your own case needs a lawyer."]],
    image: { src: "/home/features-lawyers.webp", alt: "An advocate in a black coat talking with a client across a desk, a green plant by the window" },
    link: { label: "For families", href: SITE_HREFS.forIndividuals },
  },
];

const STEPS: SiteStep[] = [
  {
    title: "Ask in plain words",
    body: "Type the question the way you would ask a friend. You do not need a section number.",
    image: { src: "/home/how-ask.webp", alt: "An illustrated phone with an empty chat box and a green question mark" },
  },
  {
    title: "Open the named source",
    body: "The reply names an Act, a section or a judgment. Read that page yourself.",
    image: { src: "/home/how-answer.webp", alt: "An illustrated answer card tagged with a section symbol beside an open law book" },
  },
  {
    title: "Book a lawyer if it is your case",
    body: "The chat explains the wording. A lawyer applies it to your facts.",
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
  { question: "Do these pages give legal advice?", answer: "No. They explain how to ask, and the chat names the statute or judgment. Advice on your own facts comes from a lawyer." },
  { question: "Is the law free to read?", answer: "Yes. Opening an Act or a judgment does not use a credit. A credit pays for the AI answer, summary or draft." },
  { question: "Which page should a lawyer open?", answer: "The lawyers page. Ask for the section before a hearing, then read that section before you cite it." },
  { question: "Which page should a student open?", answer: "The law students page. Ask which Act covers the topic, then read that Act." },
  { question: "Can a business ask about tax?", answer: "Yes. Ask what the Income Tax Ordinance says. The rate sits in the current Schedule, so read that Schedule with the section." },
  { question: "When should a family book a lawyer?", answer: "When the question is about their own case: a cheque, a case at a police station, or a court date." },
];

const POSTS: SiteBlogPost[] = [
  {
    href: "/blogs/free-legal-advice-in-pakistan",
    topic: "Legal advice",
    title: "Free legal advice in Pakistan: your real options",
    excerpt: "What you can learn from the law for free, and why a question about your own case still needs a lawyer.",
    image: { src: "/home/features-drafting.webp", alt: "A laptop, an agreement on stamp paper, a rubber stamp and green sticky notes" },
  },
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
];

const EXPLORE: SiteExploreLink[] = [
  {
    title: "Ask a legal question",
    body: "Type the question and read the statute the reply names.",
    href: SITE_HREFS.legalAiChat,
    image: { src: "/home/library-templates.webp", alt: "Illustrated letters and a certificate held with green paper clips" },
  },
  {
    title: "Pakistan Penal Code",
    body: "The criminal statute, with the sections people ask about.",
    href: SITE_HREFS.ppc,
    image: { src: "/home/features-ask.webp", alt: "An illustrated phone with a question, a green reply, a law book and a small set of scales" },
  },
  {
    title: "Summarize a document",
    body: "Turn a long judgment or contract into a short summary.",
    href: SITE_HREFS.documentSummarizer,
    image: { src: "/home/features-summarizer.webp", alt: "A stack of judgment pages turning into a one-page summary card" },
  },
  {
    title: "Draft a document",
    body: "A rent agreement, affidavit or notice in the usual format.",
    href: SITE_HREFS.legalDrafting,
    image: { src: "/home/blog-gratuity.webp", alt: "A factory worker shaking hands with a woman who is handing him an envelope" },
  },
];

export const USE_CASES_HUB = {
  slug: "use-cases",
  path: SITE_HREFS.useCases,
  title: "Lawyers, students, businesses and families",
  description: "QanoonMate for lawyers, law students, businesses and families. Ask in plain words, then read the statute or judgment the answer names.",
  sectionId: "use-cases",
  analyticsSection: "use_cases_cta",
  hero: HERO,
  zFold: {
    eyebrow: "The four pages",
    title: "Pick the page that matches your work",
    description: "The law is the same library. The starting question changes with the person asking.",
    footerLink: { label: "Ask a legal question", href: ASK_HREF } satisfies SiteLink,
  },
  rows: ROWS,
  howItWorks: { eyebrow: "How it works", title: "From a question to the page you can read", description: "Ask, open the named source, and decide if you need a lawyer." },
  steps: STEPS,
  useCases: {
    eyebrow: "Who it is for",
    title: "Four starting points, one library",
    description: "Each page below is the same library, with the question that fits that person.",
    linkLabel: "Open the page",
  },
  useCaseItems: USE_CASE_ITEMS,
  cta: {
    title: "Ask the question you actually have",
    body: "The reply names the statute or the judgment. Reading that page is free.",
    primary: { label: "Ask a legal question", href: ASK_HREF } satisfies SiteLink,
    secondary: { label: "Read the law", href: SITE_HREFS.acts } satisfies SiteLink,
    image: { src: "/home/blog-fir.webp", alt: "A police station desk at night, a register open and a paper being handed over" },
  },
  pricing: { eyebrow: "Pricing", title: "Reading the law is free", description: "A credit is used when the AI writes an answer, a summary or a draft. Opening the statute does not use a credit." },
  faq: { eyebrow: "FAQ", title: "Questions about these pages", description: "Who the four pages are for, and what the chat will and will not do." },
  faqItems: FAQ_ITEMS,
  blog: { title: "Guides that sit next to these pages", description: "Advice, citations and the sections people ask about first." },
  posts: POSTS,
  exploreTitle: "Ask, read an Act, summarize, or draft",
  explore: EXPLORE,
} satisfies FeaturePageContent;
