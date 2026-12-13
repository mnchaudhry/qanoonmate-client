import type { FeaturePageContent } from "../../_components/site-kit/feature-page/feature-page.types";
import type { SiteBlogPost, SiteExploreLink, SiteFaqItem, SiteLink, SiteStep, SiteUseCase, SiteZFoldRow } from "../../_components/site-kit/site-kit.types";
import { SITE_HREFS } from "../../_components/site-links/site-links.constants";

const ASK_HREF = "/chat";

const HERO = {
  breadcrumbs: [
    { label: "Home", href: SITE_HREFS.home },
    { label: "Compare", href: SITE_HREFS.compare },
    { label: "Pakistan Law Bot", href: SITE_HREFS.vsPakistanLawBot },
  ] satisfies SiteLink[],
  title: "QanoonMate compared with Pakistan Law Bot",
  lead: "QanoonMate compared with Pakistan Law Bot is about a reply that names a page in this library, which you then open and read.",
  note: "Pakistan Law Bot is a separate product. This page explains what you can do on QanoonMate. It does not list their features or their price.",
  primary: { label: "Ask a legal question", href: ASK_HREF },
  secondary: { label: "Read the law", href: SITE_HREFS.acts },
  image: { src: "/home/library-guides.webp", alt: "An illustrated path of five steps leading to a courthouse and a signed paper" },
  example: {
    question: "What does the reply include?",
    paragraphs: ["It names the Act and the section, or the judgment. You open that page and read it.", "Pakistan Law Bot's own site is where their product is described."],
    source: { label: "Ask a legal question", href: SITE_HREFS.legalAiChat },
  },
};

const ROWS: SiteZFoldRow[] = [
  {
    id: "reply",
    title: "The reply names a page you can open",
    paragraphs: [
      ["Ask in plain words. The answer names the Act, the section or the judgment."],
      ["That name is a link into the ", { text: "library", href: SITE_HREFS.acts }, ". Open it and read the words."],
    ],
    points: [["The source is named."], ["The page opens here."], ["You read the words."]],
    image: { src: "/home/library-templates.webp", alt: "Illustrated letters and a certificate held with green paper clips" },
    link: { label: "Ask a legal question", href: ASK_HREF },
  },
  {
    id: "procedure",
    title: "Procedure questions name the Code",
    paragraphs: [
      ["An FIR, bail, or the steps after a report belong in the ", { text: "Code of Criminal Procedure", href: SITE_HREFS.crpc }, "."],
      ["A civil suit, a plaint, or an injunction belongs in the ", { text: "Code of Civil Procedure", href: SITE_HREFS.cpc }, ". The reply should say which Code."],
    ],
    points: [["Criminal procedure has its own Code."], ["Civil procedure has its own Code."], ["You open the one it names."]],
    image: { src: "/home/features-ask.webp", alt: "An illustrated phone with a question, a green reply, a law book and a small set of scales" },
  },
  {
    id: "theirs",
    title: "Pakistan Law Bot speaks for itself",
    paragraphs: [["Pakistan Law Bot is a separate product. This page does not describe their bot or their price."], ["You can judge a QanoonMate reply by opening the section it names."]],
    points: [["We do not review their bot."], ["The check is the section."], ["The section is on this site."]],
    image: { src: "/home/features-summarizer.webp", alt: "A stack of judgment pages turning into a one-page summary card" },
  },
  {
    id: "credits",
    title: "A credit pays for the reply, not the Act",
    paragraphs: [["Opening the Code is free. A credit is used when the AI writes the answer."], ["A summary or a draft uses a credit as well. The statute underneath stays free to read."]],
    points: [["Reading is free."], ["The answer uses a credit."], ["The draft uses a credit."]],
    image: { src: "/home/blog-gratuity.webp", alt: "A factory worker shaking hands with a woman who is handing him an envelope" },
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
  { question: "Is this a review of Pakistan Law Bot?", answer: "No. It explains a QanoonMate reply: a named section you can open." },
  { question: "Does the reply include the section number?", answer: "Yes. It names the Act and the section, or the judgment, so you can open that page." },
  { question: "Which Code covers an FIR?", answer: "The Code of Criminal Procedure. Ask, then open the section the reply names." },
  { question: "Is reading an Act free?", answer: "Yes. A credit is used when the AI writes an answer, a summary or a draft." },
  { question: "Is this legal advice?", answer: "No. The chat names a source. A lawyer advises on your own case." },
  { question: "Do you quote tax rates?", answer: "No. Rates sit in the Schedules and change with the Finance Act. Read the current Schedule with the section." },
];

const POSTS: SiteBlogPost[] = [
  {
    href: "/blogs/how-to-file-income-tax-return",
    topic: "Tax return",
    title: "How to file an income tax return on IRIS",
    excerpt: "The return under the Income Tax Ordinance, and why the rate still sits in the current Schedule.",
    image: { src: "/home/library-acts.webp", alt: "White shelves of green statute volumes beside an open book with a green ribbon" },
  },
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
];

const EXPLORE: SiteExploreLink[] = [
  {
    title: "Ask a legal question",
    body: "The reply names the page you open next.",
    href: SITE_HREFS.legalAiChat,
    image: { src: "/home/features-lawyers.webp", alt: "An advocate in a black coat talking with a client across a desk, a green plant by the window" },
  },
  {
    title: "Code of Criminal Procedure",
    body: "FIRs, bail and the steps after a report.",
    href: SITE_HREFS.crpc,
    image: { src: "/home/blog-fir.webp", alt: "A police station desk at night, a register open and a paper being handed over" },
  },
  {
    title: "Code of Civil Procedure",
    body: "Plaints, written statements and injunctions.",
    href: SITE_HREFS.cpc,
    image: { src: "/home/features-drafting.webp", alt: "A laptop, an agreement on stamp paper, a rubber stamp and green sticky notes" },
  },
  {
    title: "Pakistan Law Site",
    body: "If you were comparing the site rather than the bot.",
    href: SITE_HREFS.vsPakistanLawSite,
    image: { src: "/home/features-library.webp", alt: "A woman in a library reading on a tablet, law books on the shelves behind her" },
  },
];

export const COMPARE_PAKISTAN_LAW_BOT = {
  slug: "pakistan-law-bot",
  path: SITE_HREFS.vsPakistanLawBot,
  title: "QanoonMate compared with Pakistan Law Bot",
  description: "QanoonMate compared with Pakistan Law Bot: the reply names a statute or judgment you can open here. Reading that page is free.",
  sectionId: "pakistan-law-bot",
  analyticsSection: "compare_plb_cta",
  hero: HERO,
  zFold: {
    eyebrow: "On QanoonMate",
    title: "What you can check here, beside Pakistan Law Bot",
    description: "The other product's site speaks for that product. These four points are things you can do on this site.",
    footerLink: { label: "All comparisons", href: SITE_HREFS.compare } satisfies SiteLink,
  },
  rows: ROWS,
  howItWorks: {
    eyebrow: "How it works",
    title: "Ask here, then read the page it names",
    description: "You can look at Pakistan Law Bot on its own site. Here, the next step is the statute or the judgment.",
  },
  steps: STEPS,
  useCases: { eyebrow: "Who it is for", title: "Who asks this question", description: "Lawyers, students, businesses and families use the same library.", linkLabel: "Open the page" },
  useCaseItems: USE_CASE_ITEMS,
  cta: {
    title: "Ask the question on QanoonMate",
    body: "The reply names a statute or a judgment in this library. Reading that page is free.",
    primary: { label: "Ask a legal question", href: ASK_HREF } satisfies SiteLink,
    secondary: { label: "Read the law", href: SITE_HREFS.acts } satisfies SiteLink,
    image: { src: "/features/legal-ai-chat/hero.webp", alt: "A woman reading a green chat reply on her phone, beside a law book with a green ribbon" },
  },
  pricing: { eyebrow: "Pricing", title: "Reading the law is free", description: "A credit is used when the AI writes an answer, a summary or a draft. Opening the statute does not use a credit." },
  faq: { eyebrow: "FAQ", title: "Questions about QanoonMate and Pakistan Law Bot", description: "What this page claims, and what it leaves to the other product." },
  faqItems: FAQ_ITEMS,
  blog: { title: "Guides to read next", description: "The section the answer names, and what a free answer can and cannot do." },
  posts: POSTS,
  exploreTitle: "Read the law, or open another comparison",
  explore: EXPLORE,
} satisfies FeaturePageContent;
