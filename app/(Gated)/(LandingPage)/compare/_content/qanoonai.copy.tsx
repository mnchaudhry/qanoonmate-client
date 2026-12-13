import type { FeaturePageContent } from "../../_components/site-kit/feature-page/feature-page.types";
import type { SiteBlogPost, SiteExploreLink, SiteFaqItem, SiteLink, SiteStep, SiteUseCase, SiteZFoldRow } from "../../_components/site-kit/site-kit.types";
import { SITE_HREFS } from "../../_components/site-links/site-links.constants";

const ASK_HREF = "/chat";

const HERO = {
  breadcrumbs: [
    { label: "Home", href: SITE_HREFS.home },
    { label: "Compare", href: SITE_HREFS.compare },
    { label: "QanoonAI", href: SITE_HREFS.vsQanoonai },
  ] satisfies SiteLink[],
  title: "QanoonMate compared with QanoonAI",
  lead: "QanoonMate compared with QanoonAI shows the part you can check here: a named statute or judgment, on its own page.",
  note: "QanoonAI is a separate product. This page explains what you can do on QanoonMate. It does not list their features or their price.",
  primary: { label: "Ask a legal question", href: ASK_HREF },
  secondary: { label: "Read the law", href: SITE_HREFS.acts },
  image: { src: "/home/library-templates.webp", alt: "Illustrated letters and a certificate held with green paper clips" },
  example: {
    question: "What does a QanoonMate answer point at?",
    paragraphs: ["A statute or a judgment in this library. You open that page and read it.", "QanoonAI's site is the place to read about QanoonAI."],
    source: { label: "Browse the Acts", href: SITE_HREFS.acts },
  },
};

const ROWS: SiteZFoldRow[] = [
  {
    id: "named",
    title: "The answer names the source",
    paragraphs: [
      ["Ask a question about Pakistani law. The reply names the statute or the judgment it used."],
      ["Open the ", { text: "Contract Act", href: SITE_HREFS.contractAct }, ", the ", { text: "Companies Act", href: SITE_HREFS.companiesAct }, ", or whichever Act it named, and read the section."],
    ],
    points: [["The source is named."], ["You open that Act."], ["You read the section."]],
    image: { src: "/home/features-ask.webp", alt: "An illustrated phone with a question, a green reply, a law book and a small set of scales" },
    link: { label: "Ask a legal question", href: ASK_HREF },
  },
  {
    id: "free",
    title: "The Act stays free to read",
    paragraphs: [
      ["A credit pays for the written answer. It does not pay for opening the Act."],
      ["You can read the ", { text: "Income Tax Ordinance", href: SITE_HREFS.incomeTaxOrdinance }, " or any other Act in the library without asking."],
    ],
    points: [["The Act is free to open."], ["The answer uses a credit."], ["The Schedule holds the tax rate."]],
    image: { src: "/home/features-summarizer.webp", alt: "A stack of judgment pages turning into a one-page summary card" },
    link: { label: "Open the Income Tax Ordinance", href: SITE_HREFS.incomeTaxOrdinance },
  },
  {
    id: "theirs",
    title: "QanoonAI speaks for QanoonAI",
    paragraphs: [["QanoonAI is a separate product. A search for that name belongs on their site."], ["This page does not score the two products. It tells you what a QanoonMate answer points at."]],
    points: [["We do not review QanoonAI."], ["We do not list their price."], ["The check is our named section."]],
    image: { src: "/home/blog-gratuity.webp", alt: "A factory worker shaking hands with a woman who is handing him an envelope" },
  },
  {
    id: "advice",
    title: "Neither chat is advice on your deal",
    paragraphs: [
      ["An answer that names a section is an explanation of that section."],
      ["When the question is your own contract or your own company, book a ", { text: "lawyer", href: SITE_HREFS.lawyers }, "."],
    ],
    points: [["The section is explained."], ["Your deal needs a lawyer."], ["Take the named section with you."]],
    image: { src: "/features/legal-ai-chat/hero.webp", alt: "A woman reading a green chat reply on her phone, beside a law book with a green ribbon" },
    link: { label: "Find a lawyer", href: SITE_HREFS.lawyers },
  },
];

const STEPS: SiteStep[] = [
  {
    title: "Ask the question in plain words",
    body: "A cheque, a contract, a tax notice, or a topic from class.",
    image: { src: "/home/how-ask.webp", alt: "An illustrated phone with an empty chat box and a green question mark" },
  },
  {
    title: "Open the statute or judgment",
    body: "The reply names a page in this library. Read that page.",
    image: { src: "/home/how-answer.webp", alt: "An illustrated answer card tagged with a section symbol beside an open law book" },
  },
  {
    title: "Book a lawyer for your own case",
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
  { question: "Is this a ranking of QanoonMate and QanoonAI?", answer: "No. QanoonAI's site speaks for QanoonAI. This page says what a QanoonMate answer names." },
  { question: "What can I open without paying?", answer: "Any Act or judgment in the library. A credit pays for the AI answer, summary or draft." },
  { question: "Will you tell me which product to buy?", answer: "No. Read a section here, and read their site for their product." },
  { question: "Is reading an Act free?", answer: "Yes. A credit is used when the AI writes an answer, a summary or a draft." },
  { question: "Is this legal advice?", answer: "No. The chat names a source. A lawyer advises on your own case." },
  { question: "Do you quote tax rates?", answer: "No. Rates sit in the Schedules and change with the Finance Act. Read the current Schedule with the section." },
];

const POSTS: SiteBlogPost[] = [
  {
    href: "/blogs/defamation-law-in-pakistan",
    topic: "Defamation",
    title: "Defamation law in Pakistan",
    excerpt: "Where defamation sits in the Pakistan Penal Code, and what the section actually says.",
    image: { src: "/home/library-dict.webp", alt: "An open book with a green highlighter resting on a marked line" },
  },
  {
    href: "/blogs/general-vs-special-power-of-attorney",
    topic: "Authority",
    title: "General vs special power of attorney",
    excerpt: "What a general power of attorney covers, and when a special one is the narrower paper.",
    image: { src: "/home/cta-court.webp", alt: "Lawyers walking up the marble steps of a high court in the morning" },
  },
  {
    href: "/blogs/free-legal-advice-in-pakistan",
    topic: "Legal advice",
    title: "Free legal advice in Pakistan: your real options",
    excerpt: "What you can learn from the law for free, and why a question about your own case still needs a lawyer.",
    image: { src: "/home/features-lawyers.webp", alt: "An advocate in a black coat talking with a client across a desk, a green plant by the window" },
  },
];

const EXPLORE: SiteExploreLink[] = [
  {
    title: "Contract Act, 1872",
    body: "Agreements, breach, guarantee and agency.",
    href: SITE_HREFS.contractAct,
    image: { src: "/home/blog-fir.webp", alt: "A police station desk at night, a register open and a paper being handed over" },
  },
  {
    title: "Companies Act, 2017",
    body: "Registration and the rules that bind a company.",
    href: SITE_HREFS.companiesAct,
    image: { src: "/home/features-drafting.webp", alt: "A laptop, an agreement on stamp paper, a rubber stamp and green sticky notes" },
  },
  {
    title: "Ask a legal question",
    body: "The reply names the Act you open next.",
    href: SITE_HREFS.legalAiChat,
    image: { src: "/home/features-library.webp", alt: "A woman in a library reading on a tablet, law books on the shelves behind her" },
  },
  {
    title: "All comparisons",
    body: "The other products, on their own pages.",
    href: SITE_HREFS.compare,
    image: { src: "/home/library-guides.webp", alt: "An illustrated path of five steps leading to a courthouse and a signed paper" },
  },
];

export const COMPARE_QANOONAI = {
  slug: "qanoonai",
  path: SITE_HREFS.vsQanoonai,
  title: "QanoonMate compared with QanoonAI",
  description: "QanoonMate compared with QanoonAI: an answer names a statute or judgment in this library, and you read that page. Reading is free.",
  sectionId: "qanoonai",
  analyticsSection: "compare_qanoonai_cta",
  hero: HERO,
  zFold: {
    eyebrow: "On QanoonMate",
    title: "What you can check here, beside QanoonAI",
    description: "The other product's site speaks for that product. These four points are things you can do on this site.",
    footerLink: { label: "All comparisons", href: SITE_HREFS.compare } satisfies SiteLink,
  },
  rows: ROWS,
  howItWorks: { eyebrow: "How it works", title: "Ask here, then read the page it names", description: "You can look at QanoonAI on its own site. Here, the next step is the statute or the judgment." },
  steps: STEPS,
  useCases: { eyebrow: "Who it is for", title: "Who asks this question", description: "Lawyers, students, businesses and families use the same library.", linkLabel: "Open the page" },
  useCaseItems: USE_CASE_ITEMS,
  cta: {
    title: "Ask the question on QanoonMate",
    body: "The reply names a statute or a judgment in this library. Reading that page is free.",
    primary: { label: "Ask a legal question", href: ASK_HREF } satisfies SiteLink,
    secondary: { label: "Read the law", href: SITE_HREFS.acts } satisfies SiteLink,
    image: { src: "/home/library-acts.webp", alt: "White shelves of green statute volumes beside an open book with a green ribbon" },
  },
  pricing: { eyebrow: "Pricing", title: "Reading the law is free", description: "A credit is used when the AI writes an answer, a summary or a draft. Opening the statute does not use a credit." },
  faq: { eyebrow: "FAQ", title: "Questions about QanoonMate and QanoonAI", description: "What this page claims, and what it leaves to the other product." },
  faqItems: FAQ_ITEMS,
  blog: { title: "Guides to read next", description: "The section the answer names, and what a free answer can and cannot do." },
  posts: POSTS,
  exploreTitle: "Read the law, or open another comparison",
  explore: EXPLORE,
} satisfies FeaturePageContent;
