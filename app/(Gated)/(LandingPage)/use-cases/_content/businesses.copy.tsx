import type { FeaturePageContent } from "../../_components/site-kit/feature-page/feature-page.types";
import type { SiteBlogPost, SiteExploreLink, SiteFaqItem, SiteLink, SiteStep, SiteUseCase, SiteZFoldRow } from "../../_components/site-kit/site-kit.types";
import { SITE_HREFS } from "../../_components/site-links/site-links.constants";

const ASK_HREF = "/chat";

const HERO = {
  breadcrumbs: [
    { label: "Home", href: SITE_HREFS.home },
    { label: "Use cases", href: SITE_HREFS.useCases },
    { label: "Businesses", href: SITE_HREFS.forBusinesses },
  ] satisfies SiteLink[],
  title: "QanoonMate for businesses in Pakistan",
  lead: "QanoonMate for businesses names the contract, company or tax section behind a paper, so you can open that section and read it.",
  note: "The rate of tax changes with the Finance Act. Read the current Schedule with the section. This is not advice on your own deal.",
  primary: { label: "Ask a legal question", href: ASK_HREF },
  secondary: { label: "Read the Contract Act", href: SITE_HREFS.contractAct },
  image: { src: "/home/cta-court.webp", alt: "Lawyers walking up the marble steps of a high court in the morning" },
  example: {
    question: "What does the law say if a supplier misses the date in our contract?",
    paragraphs: ["The reply names the Contract Act, 1872, and the sections on performance and breach.", "Open those sections and read them. The chat does not decide your contract."],
    source: { label: "Contract Act, 1872", href: SITE_HREFS.contractAct },
  },
};

const ROWS: SiteZFoldRow[] = [
  {
    id: "contract",
    title: "Read the Contract Act before you sign",
    paragraphs: [
      ["Ask what makes an agreement a contract, or what follows a breach. The reply names the ", { text: "Contract Act, 1872", href: SITE_HREFS.contractAct }, "."],
      ["Open the section. Chapter VII of that Act was repealed by the Sale of Goods Act, and Chapter XI by the Partnership Act, so read the chapter that is still in force."],
    ],
    points: [["The section is named."], ["Repealed chapters are marked."], ["You read it before you sign."]],
    image: { src: "/home/features-lawyers.webp", alt: "An advocate in a black coat talking with a client across a desk, a green plant by the window" },
    link: { label: "Open the Contract Act", href: SITE_HREFS.contractAct },
  },
  {
    id: "company",
    title: "Company questions go to the Companies Act",
    paragraphs: [
      ["Registration, the memorandum, and a shareholder dispute sit in the ", { text: "Companies Act, 2017", href: SITE_HREFS.companiesAct }, "."],
      ["Ask the question in plain words. Open the section the reply names and read who it binds."],
    ],
    points: [["The Act replaced the 1984 Ordinance."], ["The section says who it binds."], ["The regulator named in the Act is the SECP."]],
    image: { src: "/home/blog-fir.webp", alt: "A police station desk at night, a register open and a paper being handed over" },
    link: { label: "Open the Companies Act", href: SITE_HREFS.companiesAct },
  },
  {
    id: "tax",
    title: "Tax questions name the Ordinance, not a rate",
    paragraphs: [
      ["A question about salary, a return, or tax withheld from a payment belongs in the ", { text: "Income Tax Ordinance, 2001", href: SITE_HREFS.incomeTaxOrdinance }, "."],
      ["The reply can name the section. The rate is in the Schedule and changes with the Finance Act, so read the current Schedule with the section."],
    ],
    points: [["The section is named."], ["The rate is in the Schedule."], ["This page does not quote a rate."]],
    image: { src: "/home/features-drafting.webp", alt: "A laptop, an agreement on stamp paper, a rubber stamp and green sticky notes" },
    link: { label: "Open the Income Tax Ordinance", href: SITE_HREFS.incomeTaxOrdinance },
  },
  {
    id: "draft",
    title: "A draft is a starting paper",
    paragraphs: [
      ["A rent agreement, an affidavit or a notice can be filled in the ", { text: "drafting", href: SITE_HREFS.legalDrafting }, " tool."],
      ["Read the draft before you sign it or send it. It is not a document a court has accepted, and it is not advice on your deal."],
    ],
    points: [["The format is the usual paper."], ["You fill the names and the amounts."], ["You read it before you sign."]],
    image: { src: "/home/features-library.webp", alt: "A woman in a library reading on a tablet, law books on the shelves behind her" },
    link: { label: "Open legal drafting", href: SITE_HREFS.legalDrafting },
  },
];

const STEPS: SiteStep[] = [
  {
    title: "Ask about the paper",
    body: "A contract, a company form, or a tax notice. Plain words are enough.",
    image: { src: "/home/how-ask.webp", alt: "An illustrated phone with an empty chat box and a green question mark" },
  },
  {
    title: "Open the Act it names",
    body: "Read the section. For tax, read the current Schedule as well.",
    image: { src: "/home/how-answer.webp", alt: "An illustrated answer card tagged with a section symbol beside an open law book" },
  },
  {
    title: "Sign only after you have read it",
    body: "A draft is a starting paper. Your own deal may need a lawyer.",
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
  { question: "Will it tell me whether to sign?", answer: "No. It names the section. You read that section, and a lawyer can advise on your deal." },
  { question: "Does it quote income tax rates?", answer: "No. Rates sit in the Schedules and change with the Finance Act. Read the current Schedule with the section." },
  { question: "Which Act covers a private company?", answer: "The Companies Act, 2017. Ask the question, then open the section the reply names." },
  { question: "Is a generated rent agreement ready to sign?", answer: "Read it first. It follows the usual format. It is not advice on your tenancy." },
  { question: "Is reading the Contract Act free?", answer: "Yes. A credit is used when the AI writes an answer or a draft." },
  { question: "What if the other party is already in breach?", answer: "Ask which Contract Act sections cover breach, read them, and book a lawyer if the dispute is yours." },
];

const POSTS: SiteBlogPost[] = [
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
  {
    href: "/blogs/agreement-to-sell-vs-sale-deed",
    topic: "Property",
    title: "Agreement to sell vs sale deed",
    excerpt: "How an agreement to sell differs from the deed that transfers the property.",
    image: { src: "/home/features-summarizer.webp", alt: "A stack of judgment pages turning into a one-page summary card" },
  },
];

const EXPLORE: SiteExploreLink[] = [
  {
    title: "Contract Act, 1872",
    body: "What makes an agreement a contract, and what follows a breach.",
    href: SITE_HREFS.contractAct,
    image: { src: "/home/blog-gratuity.webp", alt: "A factory worker shaking hands with a woman who is handing him an envelope" },
  },
  {
    title: "Companies Act, 2017",
    body: "Registration, the memorandum, and disputes between members.",
    href: SITE_HREFS.companiesAct,
    image: { src: "/features/legal-ai-chat/hero.webp", alt: "A woman reading a green chat reply on her phone, beside a law book with a green ribbon" },
  },
  {
    title: "Income Tax Ordinance, 2001",
    body: "The charge, the return, and tax withheld from a payment.",
    href: SITE_HREFS.incomeTaxOrdinance,
    image: { src: "/home/library-acts.webp", alt: "White shelves of green statute volumes beside an open book with a green ribbon" },
  },
  {
    title: "Draft a document",
    body: "A rent agreement, affidavit or notice you then read yourself.",
    href: SITE_HREFS.legalDrafting,
    image: { src: "/home/library-dict.webp", alt: "An open book with a green highlighter resting on a marked line" },
  },
];

export const FOR_BUSINESSES = {
  slug: "businesses",
  path: SITE_HREFS.forBusinesses,
  title: "QanoonMate for businesses in Pakistan",
  description: "Businesses ask what the Contract Act, the Companies Act or the Income Tax Ordinance says, then read that section. Reading it is free.",
  sectionId: "businesses",
  analyticsSection: "use_businesses_cta",
  hero: HERO,
  zFold: {
    eyebrow: "The paper in front of you",
    title: "A contract, a company, or a tax section",
    description: "Ask about the paper. The reply names the Act. You read the section before you sign or pay.",
    footerLink: { label: "See all use cases", href: SITE_HREFS.useCases } satisfies SiteLink,
  },
  rows: ROWS,
  howItWorks: { eyebrow: "How it works", title: "From the paper to the section", description: "Ask about the contract, the company or the tax notice, then read the section." },
  steps: STEPS,
  useCases: { eyebrow: "Who it is for", title: "Who else asks", description: "Lawyers, students and families use the same library for different papers.", linkLabel: "Open the page" },
  useCaseItems: USE_CASE_ITEMS,
  cta: {
    title: "Ask what the Act says about this paper",
    body: "The reply names the section. You open it and read it. Reading the Act is free.",
    primary: { label: "Ask a legal question", href: ASK_HREF } satisfies SiteLink,
    secondary: { label: "Read the Contract Act", href: SITE_HREFS.contractAct } satisfies SiteLink,
    image: { src: "/home/library-guides.webp", alt: "An illustrated path of five steps leading to a courthouse and a signed paper" },
  },
  pricing: { eyebrow: "Pricing", title: "Reading the law is free", description: "A credit is used when the AI writes an answer, a summary or a draft. Opening the statute does not use a credit." },
  faq: { eyebrow: "FAQ", title: "Questions from businesses", description: "Contracts, companies, tax, and what this page will not tell you." },
  faqItems: FAQ_ITEMS,
  blog: { title: "Guides next to contracts and tax", description: "Sale deeds, powers of attorney, and the filer rules people ask about." },
  posts: POSTS,
  exploreTitle: "The Contract Act, companies, tax and drafts",
  explore: EXPLORE,
} satisfies FeaturePageContent;
