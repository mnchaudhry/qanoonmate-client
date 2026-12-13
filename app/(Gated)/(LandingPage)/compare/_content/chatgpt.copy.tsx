import type { FeaturePageContent } from "../../_components/site-kit/feature-page/feature-page.types";
import type { SiteBlogPost, SiteExploreLink, SiteFaqItem, SiteLink, SiteStep, SiteUseCase, SiteZFoldRow } from "../../_components/site-kit/site-kit.types";
import { SITE_HREFS } from "../../_components/site-links/site-links.constants";

const ASK_HREF = "/chat";

const HERO = {
  breadcrumbs: [
    { label: "Home", href: SITE_HREFS.home },
    { label: "Compare", href: SITE_HREFS.compare },
    { label: "ChatGPT", href: SITE_HREFS.vsChatgpt },
  ] satisfies SiteLink[],
  title: "QanoonMate compared with ChatGPT",
  lead: "QanoonMate compared with ChatGPT: ChatGPT answers many subjects, and QanoonMate names a Pakistani statute or judgment you open on this site.",
  note: "ChatGPT is a separate product. This page explains what you can do on QanoonMate. It does not list their features or their price.",
  primary: { label: "Ask a legal question", href: ASK_HREF },
  secondary: { label: "Read the law", href: SITE_HREFS.acts },
  image: { src: "/home/features-ask.webp", alt: "An illustrated phone with a question, a green reply, a law book and a small set of scales" },
  example: {
    question: "Where do I read the section itself?",
    paragraphs: ["On this site. The reply names the Act and the section, and that page opens here.", "ChatGPT is a general chat. The statute text you want is the library page."],
    source: { label: "Browse the Acts", href: SITE_HREFS.acts },
  },
};

const ROWS: SiteZFoldRow[] = [
  {
    id: "general",
    title: "ChatGPT covers many subjects",
    paragraphs: [
      ["ChatGPT is a general chat. People use it for many questions, including law."],
      ["QanoonMate is for Pakistani law in this library. The reply names a page here, such as the ", { text: "Pakistan Penal Code", href: SITE_HREFS.ppc }, ", and you open that page."],
    ],
    points: [["ChatGPT is a general chat."], ["The source here is a library page."], ["You read that page."]],
    image: { src: "/home/features-summarizer.webp", alt: "A stack of judgment pages turning into a one-page summary card" },
    link: { label: "Ask a legal question", href: ASK_HREF },
  },
  {
    id: "open",
    title: "The named page opens on this site",
    paragraphs: [
      ["When the reply names a section, that section has its own URL in the ", { text: "law library", href: SITE_HREFS.acts }, "."],
      ["You are reading the statute text on this site, not a paragraph that only mentions the section."],
    ],
    points: [["The section has its own page."], ["The page is the statute."], ["Reading it is free."]],
    image: { src: "/home/blog-gratuity.webp", alt: "A factory worker shaking hands with a woman who is handing him an envelope" },
    link: { label: "Browse the Acts", href: SITE_HREFS.acts },
  },
  {
    id: "check",
    title: "Check the section, whoever answered",
    paragraphs: [
      ["A chat can misstate a section. The check is the same: open the section and read it."],
      ["On this site the reply is tied to a page you can open, including the ", { text: "Constitution", href: SITE_HREFS.constitution }, " when that is the source."],
    ],
    points: [["Read the section itself."], ["The page is one click away."], ["The statute is the source."]],
    image: { src: "/features/legal-ai-chat/hero.webp", alt: "A woman reading a green chat reply on her phone, beside a law book with a green ribbon" },
    link: { label: "Open the Constitution", href: SITE_HREFS.constitution },
  },
  {
    id: "advice",
    title: "A general chat is not advice on your case",
    paragraphs: [["ChatGPT and QanoonMate both stop short of advice on your own facts."], ["Book a ", { text: "lawyer", href: SITE_HREFS.lawyers }, " for that. Take the section you read with you."]],
    points: [["The chat explains a source."], ["Your case needs a lawyer."], ["The section goes with you."]],
    image: { src: "/home/library-acts.webp", alt: "White shelves of green statute volumes beside an open book with a green ribbon" },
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
  { question: "Is ChatGPT a Pakistani statute library?", answer: "ChatGPT is a general chat. QanoonMate names a statute or judgment in this library, and you open that page here." },
  { question: "Can ChatGPT mention Pakistani law?", answer: "Yes. When you want the section itself, open it in this library and read the wording." },
  { question: "What is different about the reply here?", answer: "It names a page on this site. You open that page and read the statute or the judgment." },
  { question: "Is reading an Act free?", answer: "Yes. A credit is used when the AI writes an answer, a summary or a draft." },
  { question: "Is this legal advice?", answer: "No. The chat names a source. A lawyer advises on your own case." },
  { question: "Do you quote tax rates?", answer: "No. Rates sit in the Schedules and change with the Finance Act. Read the current Schedule with the section." },
];

const POSTS: SiteBlogPost[] = [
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
  {
    href: "/blogs/how-to-read-case-citations",
    topic: "Citations",
    title: "How to read a Pakistani case citation",
    excerpt: "What the letters in a citation stand for, so you can find the judgment the answer named.",
    image: { src: "/home/blog-fir.webp", alt: "A police station desk at night, a register open and a paper being handed over" },
  },
];

const EXPLORE: SiteExploreLink[] = [
  {
    title: "Ask a legal question",
    body: "The reply names a page in this library.",
    href: SITE_HREFS.legalAiChat,
    image: { src: "/home/features-drafting.webp", alt: "A laptop, an agreement on stamp paper, a rubber stamp and green sticky notes" },
  },
  {
    title: "Browse the Acts",
    body: "Open the statute and read the section.",
    href: SITE_HREFS.acts,
    image: { src: "/home/features-library.webp", alt: "A woman in a library reading on a tablet, law books on the shelves behind her" },
  },
  {
    title: "Constitution of Pakistan",
    body: "The articles, on their own pages.",
    href: SITE_HREFS.constitution,
    image: { src: "/home/library-guides.webp", alt: "An illustrated path of five steps leading to a courthouse and a signed paper" },
  },
  {
    title: "All comparisons",
    body: "DigiLawyer, Pakistan Law Site, Pakistan Law Bot and QanoonAI.",
    href: SITE_HREFS.compare,
    image: { src: "/home/library-templates.webp", alt: "Illustrated letters and a certificate held with green paper clips" },
  },
];

export const COMPARE_CHATGPT = {
  slug: "chatgpt",
  path: SITE_HREFS.vsChatgpt,
  title: "QanoonMate compared with ChatGPT",
  description: "QanoonMate compared with ChatGPT: ask about Pakistani law and open the statute or judgment the answer names. That page is in this library.",
  sectionId: "chatgpt",
  analyticsSection: "compare_chatgpt_cta",
  hero: HERO,
  zFold: {
    eyebrow: "On QanoonMate",
    title: "What you can check here, beside ChatGPT",
    description: "The other product's site speaks for that product. These four points are things you can do on this site.",
    footerLink: { label: "All comparisons", href: SITE_HREFS.compare } satisfies SiteLink,
  },
  rows: ROWS,
  howItWorks: { eyebrow: "How it works", title: "Ask here, then read the page it names", description: "You can look at ChatGPT on its own site. Here, the next step is the statute or the judgment." },
  steps: STEPS,
  useCases: { eyebrow: "Who it is for", title: "Who asks this question", description: "Lawyers, students, businesses and families use the same library.", linkLabel: "Open the page" },
  useCaseItems: USE_CASE_ITEMS,
  cta: {
    title: "Ask the question on QanoonMate",
    body: "The reply names a statute or a judgment in this library. Reading that page is free.",
    primary: { label: "Ask a legal question", href: ASK_HREF } satisfies SiteLink,
    secondary: { label: "Read the law", href: SITE_HREFS.acts } satisfies SiteLink,
    image: { src: "/home/library-dict.webp", alt: "An open book with a green highlighter resting on a marked line" },
  },
  pricing: { eyebrow: "Pricing", title: "Reading the law is free", description: "A credit is used when the AI writes an answer, a summary or a draft. Opening the statute does not use a credit." },
  faq: { eyebrow: "FAQ", title: "Questions about QanoonMate and ChatGPT", description: "What this page claims, and what it leaves to the other product." },
  faqItems: FAQ_ITEMS,
  blog: { title: "Guides to read next", description: "The section the answer names, and what a free answer can and cannot do." },
  posts: POSTS,
  exploreTitle: "Read the law, or open another comparison",
  explore: EXPLORE,
} satisfies FeaturePageContent;
