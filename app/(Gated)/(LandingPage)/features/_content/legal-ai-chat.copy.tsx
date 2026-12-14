import type { FeaturePageContent } from "../../_components/site-kit/feature-page/feature-page.types";
import type { SiteBlogPost, SiteExploreLink, SiteFaqItem, SiteLink, SiteStep, SiteUseCase, SiteZFoldRow } from "../../_components/site-kit/site-kit.types";
import { SITE_HREFS } from "../../_components/site-links/site-links.constants";
import { assetUrl } from "@/lib/assets";

const ASK_HREF = "/chat";

const HERO_IMAGE = { src: assetUrl("features/legal-ai-chat-hero.webp"), alt: "A woman reading a green chat reply on her phone, beside a law book with a green ribbon" };

export const LEGAL_AI_CHAT_PATH = "/features/legal-ai-chat";

export const LEGAL_AI_CHAT_TITLE = "AI lawyer Pakistan: ask the law";

export const LEGAL_AI_CHAT_DESCRIPTION = "Ask an AI lawyer in Pakistan in plain words. The answer names the statute or judgment. This is not legal advice on your case.";

export const LEGAL_AI_CHAT_HERO = {
  breadcrumbs: [
    { label: "Home", href: SITE_HREFS.home },
    { label: "Features", href: SITE_HREFS.features },
    { label: "AI lawyer", href: LEGAL_AI_CHAT_PATH },
  ] satisfies SiteLink[],
  title: LEGAL_AI_CHAT_TITLE,
  lead: "AI lawyer Pakistan answers a question in plain words and names the statute or the judgment it used.",
  note: "This is not legal advice on your case. You read the statute or the judgment yourself, and credits pay for the reply.",
  primary: { label: "Ask a legal question", href: ASK_HREF },
  secondary: { label: "Read the law", href: SITE_HREFS.acts },
  image: HERO_IMAGE,
  example: {
    question: "What does the law say if a cheque I was given bounces?",
    paragraphs: [
      "The reply names Pakistan Penal Code, section 489-F. It does not decide your cheque, and it does not tell you what to file.",
      "Open the section and read the wording. If a judgment is the source, the answer names that case, and you open the decision the same way.",
    ],
    source: { label: "Pakistan Penal Code, section 489-F", href: SITE_HREFS.ppc },
  },
};

export const LEGAL_AI_CHAT_Z_FOLD = {
  eyebrow: "The reply",
  title: "The reply names the statute or the judgment",
  description: "You ask a question about Pakistani law. The reply names the Act, section or judgment. You open that page and read it.",
  footerLink: { label: "See all features", href: SITE_HREFS.features } satisfies SiteLink,
};

export const LEGAL_AI_CHAT_ROWS: SiteZFoldRow[] = [
  {
    id: "ask",
    title: "Ask in plain words",
    paragraphs: [
      ["Type the question the way you would ask a friend. A cheque that bounced, a rent dispute, a nikah, or a problem at work. You do not need the name of an Act, or a section number, to start."],
      ["The reply comes back in a few short points. This chat also opens from the ", { text: "home page", href: SITE_HREFS.home }, ", so you can start there or on this page."],
    ],
    points: [["Plain English is enough."], ["You can ask about family, property, work, tax or a criminal matter."], ["The reply names the statute or judgment it used."]],
    image: { src: assetUrl("home/features-ask.webp"), alt: "An illustrated phone with a question, a green reply, a law book and a small set of scales" },
    link: { label: "Ask a question", href: ASK_HREF },
  },
  {
    id: "statute",
    title: "The answer names the statute",
    paragraphs: [
      [
        "Each point can name the Act and the section it used. That might be the ",
        { text: "Pakistan Penal Code", href: SITE_HREFS.ppc },
        ", the ",
        { text: "Code of Criminal Procedure", href: SITE_HREFS.crpc },
        ", or the ",
        { text: "Constitution", href: SITE_HREFS.constitution },
        ".",
      ],
      ["Open that section in the ", { text: "law library", href: SITE_HREFS.acts }, " and read the wording yourself. The reply only summarizes that section."],
    ],
    points: [["The Act and the section are named."], ["The source opens on its own page."], ["Reading a statute does not use a credit."]],
    image: { src: assetUrl("home/library-acts.webp"), alt: "White shelves of green statute volumes beside an open book with a green ribbon" },
  },
  {
    id: "judgment",
    title: "The answer names the judgment",
    paragraphs: [
      ["When a court decision is the source, the answer names that judgment. You can see which case the point rests on, instead of a general claim about what the courts do."],
      ["Open it in ", { text: "case law", href: SITE_HREFS.caseLaws }, " and read the decision the court wrote."],
    ],
    points: [["The case is named, not only described."], ["You can open the decision and read it."], ["Read the judgment the reply names."]],
    image: { src: assetUrl("home/cta-court.webp"), alt: "Lawyers walking up the marble steps of a high court in the morning" },
    link: { label: "Browse case law", href: SITE_HREFS.caseLaws },
  },
  {
    id: "advice",
    title: "It is not legal advice on your case",
    paragraphs: [
      ["Legal advice applies the law to your own facts. This chat does not do that. It explains what the statute or the judgment says, and it says so when you need a lawyer."],
      [
        "When the question is about your own case, ",
        { text: "talk to a lawyer", href: SITE_HREFS.lawyers },
        " and take the answer and its sources to the meeting. The lawyer can start from the named section instead of from scratch.",
      ],
    ],
    points: [["It explains the law."], ["It does not advise on your facts."], ["A booked lawyer can use the named source as the starting point."]],
    image: { src: assetUrl("home/features-lawyers.webp"), alt: "An advocate in a black coat talking with a client across a desk, a green plant by the window" },
    link: { label: "Find a lawyer", href: SITE_HREFS.lawyers },
  },
];

export const LEGAL_AI_CHAT_HOW_IT_WORKS = {
  eyebrow: "How it works",
  title: "From question to the source in three steps",
  description: "No section number needed. Ask, read the law the answer names, then decide if you need a lawyer.",
};

export const LEGAL_AI_CHAT_STEPS: SiteStep[] = [
  {
    title: "Ask your question",
    body: "Type it in plain words, about a cheque, a rent dispute, a nikah or a job.",
    image: { src: assetUrl("home/how-ask.webp"), alt: "An illustrated phone with an empty chat box and a green question mark" },
  },
  {
    title: "Read the named source",
    body: "The reply names the Act, section or judgment. Open it and read the words yourself.",
    image: { src: assetUrl("home/how-answer.webp"), alt: "An illustrated answer card tagged with a section symbol beside an open law book" },
  },
  {
    title: "Stop, or talk to a lawyer",
    body: "Reading the source is free. Book a lawyer when you need legal advice on your own case.",
    image: { src: assetUrl("home/how-next.webp"), alt: "An illustrated open book beside a lawyer meeting a client" },
  },
];

export const LEGAL_AI_CHAT_USE_CASES = {
  eyebrow: "Who asks",
  title: "Lawyers, students, businesses and families",
  description: "Lawyers ask about a hearing. Students ask about an Act. Families ask about property, a nikah or unpaid wages.",
  linkLabel: "See questions",
};

export const LEGAL_AI_CHAT_USE_CASE_ITEMS: SiteUseCase[] = [
  {
    title: "Lawyers",
    body: "Ask for the section or judgment for a hearing, then open that source before you cite it.",
    href: SITE_HREFS.forLawyers,
    image: { src: assetUrl("home/use-lawyers.webp"), alt: "An advocate reviewing files on a laptop in a court bar room" },
  },
  {
    title: "Law students",
    body: "Ask which Act or judgment covers a topic in class, then read that source.",
    href: SITE_HREFS.forLawStudents,
    image: { src: assetUrl("home/use-students.webp"), alt: "Two law students studying together with law books and a laptop" },
  },
  {
    title: "Business owners",
    body: "Ask what a contract, tax notice or labour rule says, then read that rule.",
    href: SITE_HREFS.forBusinesses,
    image: { src: assetUrl("home/use-business.webp"), alt: "A business owner reading a contract in her office" },
  },
  {
    title: "Families",
    body: "Ask about property, inheritance or a police matter, then read the section the reply names.",
    href: SITE_HREFS.forIndividuals,
    image: { src: assetUrl("home/use-individuals.webp"), alt: "A father and his daughter going through property papers at home" },
  },
  {
    title: "Couples",
    body: "Ask what a nikah nama records, then open the rule and read it yourself.",
    href: SITE_HREFS.forIndividuals,
    image: { src: assetUrl("home/blog-mehr.webp"), alt: "A red bridal dress, a gold ring and a nikah nama on a white bedspread" },
  },
  {
    title: "Employees",
    body: "Ask about gratuity, a warning or unpaid wages, then read the labour rule the reply names.",
    href: SITE_HREFS.forIndividuals,
    image: { src: assetUrl("home/blog-gratuity.webp"), alt: "A factory worker shaking hands with a woman who is handing him an envelope" },
  },
];

export const LEGAL_AI_CHAT_CTA = {
  title: "Ask your first question",
  body: "Type it in plain words. The answer names the statute or the judgment, and reading that law is free.",
  primary: { label: "Ask a legal question", href: ASK_HREF } satisfies SiteLink,
  secondary: { label: "Read the law", href: SITE_HREFS.acts } satisfies SiteLink,
  image: { src: assetUrl("home/newsletter-rooftop.webp"), alt: "A man on a rooftop at dusk, reading a green screen on his phone" },
};

export const LEGAL_AI_CHAT_PRICING = {
  eyebrow: "Pricing",
  title: "Credits pay for the answer",
  description: "Reading a statute or a judgment is free. A credit is used when the AI writes the answer.",
};

export const LEGAL_AI_CHAT_FAQ = { eyebrow: "FAQ", title: "Questions about the AI lawyer", description: "What the chat does, what a credit pays for, and when you still need a lawyer." };

export const LEGAL_AI_CHAT_FAQ_ITEMS: SiteFaqItem[] = [
  { question: "Is this legal advice?", answer: "No. The chat explains the statute or judgment it used. Legal advice on your own case comes from a lawyer you book." },
  { question: "What does the answer include?", answer: "It names the Act, section or judgment behind the reply, so you can open that source and read it." },
  { question: "Do I pay to read the law?", answer: "No. Reading a statute or a judgment is free. A credit is used when the AI writes an answer." },
  { question: "When do I still need a lawyer?", answer: "When the question is about your own case. Book a lawyer and take the reply and its sources to the meeting." },
  { question: "How should I ask?", answer: "Type the question in plain words, the way you would ask a friend. You do not need a section number to start." },
  { question: "Which law does it use?", answer: "Pakistani statutes and judgments in the library. The answer names the ones it used." },
];

export const LEGAL_AI_CHAT_BLOG = {
  title: "How to ask a question and how to read the judgment",
  description: "Three guides: what free legal advice covers, how to read a citation, and how to find a judgment.",
};

export const LEGAL_AI_CHAT_POSTS: SiteBlogPost[] = [
  {
    href: "/blogs/free-legal-advice-in-pakistan",
    topic: "Legal advice",
    title: "Free legal advice in Pakistan: your real options",
    excerpt: "What you can learn from the law for free, and why advice on your own case still needs a lawyer.",
    image: { src: assetUrl("home/blog-fir.webp"), alt: "A police station desk at night, a register open and a paper being handed over" },
  },
  {
    href: "/blogs/how-to-read-case-citations",
    topic: "Citations",
    title: "How to read a Pakistani case citation",
    excerpt: "What the letters in a citation stand for, so you can find the judgment the answer named.",
    image: { src: assetUrl("home/library-dict.webp"), alt: "An open book with a green highlighter resting on a marked line" },
  },
  {
    href: "/blogs/how-to-find-case-law-in-pakistan",
    topic: "Case law",
    title: "How to find case law in Pakistan",
    excerpt: "How to go from a question to the judgment, then read the decision yourself.",
    image: { src: assetUrl("home/features-library.webp"), alt: "A woman in a library reading on a tablet, law books on the shelves behind her" },
  },
];

export const LEGAL_AI_CHAT_EXPLORE_TITLE = "Case law, templates, summaries and drafts";

export const LEGAL_AI_CHAT_EXPLORE: SiteExploreLink[] = [
  {
    title: "Search case law",
    body: "Look up the judgment behind an answer and read the decision.",
    href: SITE_HREFS.caseLawSearch,
    image: { src: assetUrl("home/library-guides.webp"), alt: "An illustrated path of five steps leading to a courthouse and a signed paper" },
  },
  {
    title: "Legal templates",
    body: "Letters, deeds and notices in the usual Pakistani format.",
    href: SITE_HREFS.templates,
    image: { src: assetUrl("home/library-templates.webp"), alt: "Illustrated letters and a certificate held with green paper clips" },
  },
  {
    title: "Summarize a document",
    body: "Turn a long judgment or contract into a short summary.",
    href: SITE_HREFS.documentSummarizer,
    image: { src: assetUrl("home/features-summarizer.webp"), alt: "A stack of judgment pages turning into a one-page summary card" },
  },
  {
    title: "Draft a document",
    body: "Fill a rent agreement, affidavit or notice in the usual format.",
    href: SITE_HREFS.legalDrafting,
    image: { src: assetUrl("home/features-drafting.webp"), alt: "A laptop, an agreement on stamp paper, a rubber stamp and green sticky notes" },
  },
];

export const LEGAL_AI_CHAT = {
  slug: "legal-ai-chat",
  path: LEGAL_AI_CHAT_PATH,
  title: LEGAL_AI_CHAT_TITLE,
  description: LEGAL_AI_CHAT_DESCRIPTION,
  sectionId: "legal-ai-chat",
  analyticsSection: "legal_ai_chat_cta",
  hero: LEGAL_AI_CHAT_HERO,
  zFold: LEGAL_AI_CHAT_Z_FOLD,
  rows: LEGAL_AI_CHAT_ROWS,
  howItWorks: LEGAL_AI_CHAT_HOW_IT_WORKS,
  steps: LEGAL_AI_CHAT_STEPS,
  useCases: LEGAL_AI_CHAT_USE_CASES,
  useCaseItems: LEGAL_AI_CHAT_USE_CASE_ITEMS,
  cta: LEGAL_AI_CHAT_CTA,
  pricing: LEGAL_AI_CHAT_PRICING,
  faq: LEGAL_AI_CHAT_FAQ,
  faqItems: LEGAL_AI_CHAT_FAQ_ITEMS,
  blog: LEGAL_AI_CHAT_BLOG,
  posts: LEGAL_AI_CHAT_POSTS,
  exploreTitle: LEGAL_AI_CHAT_EXPLORE_TITLE,
  explore: LEGAL_AI_CHAT_EXPLORE,
} satisfies FeaturePageContent;
