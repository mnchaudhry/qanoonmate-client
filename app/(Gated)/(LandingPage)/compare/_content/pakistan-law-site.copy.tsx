import type { FeaturePageContent } from "../../_components/site-kit/feature-page/feature-page.types";
import type { SiteBlogPost, SiteExploreLink, SiteFaqItem, SiteLink, SiteStep, SiteUseCase, SiteZFoldRow } from "../../_components/site-kit/site-kit.types";
import { SITE_HREFS } from "../../_components/site-links/site-links.constants";

const ASK_HREF = "/chat";

const HERO = {
  breadcrumbs: [
    { label: "Home", href: SITE_HREFS.home },
    { label: "Compare", href: SITE_HREFS.compare },
    { label: "Pakistan Law Site", href: SITE_HREFS.vsPakistanLawSite },
  ] satisfies SiteLink[],
  title: "QanoonMate compared with Pakistan Law Site",
  lead: "QanoonMate compared with Pakistan Law Site is about the Acts you can open here, and the answer that names one of them.",
  note: "Pakistan Law Site is a separate product. This page explains what you can do on QanoonMate. It does not list their features or their price.",
  primary: { label: "Ask a legal question", href: ASK_HREF },
  secondary: { label: "Read the law", href: SITE_HREFS.acts },
  image: { src: "/home/features-library.webp", alt: "A woman in a library reading on a tablet, law books on the shelves behind her" },
  example: {
    question: "Can I read the Penal Code without asking a question?",
    paragraphs: ["Yes. Open the Pakistan Penal Code page and read the chapters and the sections.", "Ask only when you do not yet know which section you need."],
    source: { label: "Pakistan Penal Code", href: SITE_HREFS.ppc },
  },
};

const ROWS: SiteZFoldRow[] = [
  {
    id: "read",
    title: "Read the Act on its own page",
    paragraphs: [
      [
        "The ",
        { text: "Pakistan Penal Code", href: SITE_HREFS.ppc },
        ", the ",
        { text: "Constitution", href: SITE_HREFS.constitution },
        " and the procedure Codes each have a page with the chapters and the sections people open.",
      ],
      ["You can read those pages without asking a question. Reading does not use a credit."],
    ],
    points: [["The Act is a full page."], ["Chapters are listed."], ["Reading is free."]],
    image: { src: "/home/library-guides.webp", alt: "An illustrated path of five steps leading to a courthouse and a signed paper" },
    link: { label: "Browse the Acts", href: SITE_HREFS.acts },
  },
  {
    id: "ask",
    title: "Ask when you do not know the section",
    paragraphs: [["If you do not know which section applies, ask in plain words."], ["The reply names the section. You then open it and read the wording, including any illustration under it."]],
    points: [["Plain words are enough."], ["The section is named."], ["You still read it."]],
    image: { src: "/home/library-templates.webp", alt: "Illustrated letters and a certificate held with green paper clips" },
    link: { label: "Ask a legal question", href: ASK_HREF },
  },
  {
    id: "theirs",
    title: "Pakistan Law Site speaks for itself",
    paragraphs: [
      ["Pakistan Law Site is a separate product. A search for that name belongs on their site."],
      ["This page does not compare databases feature by feature. It shows the statutes you can open here."],
    ],
    points: [["We do not list their library."], ["We do not list their price."], ["You can open our Acts yourself."]],
    image: { src: "/home/features-ask.webp", alt: "An illustrated phone with a question, a green reply, a law book and a small set of scales" },
  },
  {
    id: "case",
    title: "A judgment is named, then opened",
    paragraphs: [["When the source is a decision, the reply names the case."], ["Open it in ", { text: "case law search", href: SITE_HREFS.caseLawSearch }, " and read the decision the court wrote."]],
    points: [["The case is named."], ["You open the decision."], ["The decision is the source."]],
    image: { src: "/home/features-summarizer.webp", alt: "A stack of judgment pages turning into a one-page summary card" },
    link: { label: "Search case law", href: SITE_HREFS.caseLawSearch },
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
  { question: "Is this a review of Pakistan Law Site?", answer: "No. Their site speaks for their product. This page says what you can read on QanoonMate." },
  { question: "Can I read an Act without asking?", answer: "Yes. Open the Act page and read the chapters. That does not use a credit." },
  { question: "What if I do not know the section?", answer: "Ask in plain words. The reply names the section, and you open it." },
  { question: "Is reading an Act free?", answer: "Yes. A credit is used when the AI writes an answer, a summary or a draft." },
  { question: "Is this legal advice?", answer: "No. The chat names a source. A lawyer advises on your own case." },
  { question: "Do you quote tax rates?", answer: "No. Rates sit in the Schedules and change with the Finance Act. Read the current Schedule with the section." },
];

const POSTS: SiteBlogPost[] = [
  {
    href: "/blogs/pre-arrest-bail",
    topic: "Bail",
    title: "Pre-arrest bail in Pakistan",
    excerpt: "What pre-arrest bail is, and the Code of Criminal Procedure section people open first.",
    image: { src: "/features/legal-ai-chat/hero.webp", alt: "A woman reading a green chat reply on her phone, beside a law book with a green ribbon" },
  },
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
];

const EXPLORE: SiteExploreLink[] = [
  {
    title: "Browse the Acts",
    body: "The Penal Code, the Codes, the Constitution and the others.",
    href: SITE_HREFS.acts,
    image: { src: "/home/cta-court.webp", alt: "Lawyers walking up the marble steps of a high court in the morning" },
  },
  {
    title: "Constitution of Pakistan",
    body: "The articles, on their own pages.",
    href: SITE_HREFS.constitution,
    image: { src: "/home/features-lawyers.webp", alt: "An advocate in a black coat talking with a client across a desk, a green plant by the window" },
  },
  {
    title: "Search case law",
    body: "Open the judgment the reply named.",
    href: SITE_HREFS.caseLawSearch,
    image: { src: "/home/blog-fir.webp", alt: "A police station desk at night, a register open and a paper being handed over" },
  },
  {
    title: "Pakistan Law Bot",
    body: "The same library, if you were looking at the bot.",
    href: SITE_HREFS.vsPakistanLawBot,
    image: { src: "/home/features-drafting.webp", alt: "A laptop, an agreement on stamp paper, a rubber stamp and green sticky notes" },
  },
];

export const COMPARE_PAKISTAN_LAW_SITE = {
  slug: "pakistan-law-site",
  path: SITE_HREFS.vsPakistanLawSite,
  title: "QanoonMate compared with Pakistan Law Site",
  description: "QanoonMate compared with Pakistan Law Site: read the Act here, and ask a question that names the section. Reading the Act is free.",
  sectionId: "pakistan-law-site",
  analyticsSection: "compare_pls_cta",
  hero: HERO,
  zFold: {
    eyebrow: "On QanoonMate",
    title: "What you can check here, beside Pakistan Law Site",
    description: "The other product's site speaks for that product. These four points are things you can do on this site.",
    footerLink: { label: "All comparisons", href: SITE_HREFS.compare } satisfies SiteLink,
  },
  rows: ROWS,
  howItWorks: {
    eyebrow: "How it works",
    title: "Ask here, then read the page it names",
    description: "You can look at Pakistan Law Site on its own site. Here, the next step is the statute or the judgment.",
  },
  steps: STEPS,
  useCases: { eyebrow: "Who it is for", title: "Who asks this question", description: "Lawyers, students, businesses and families use the same library.", linkLabel: "Open the page" },
  useCaseItems: USE_CASE_ITEMS,
  cta: {
    title: "Ask the question on QanoonMate",
    body: "The reply names a statute or a judgment in this library. Reading that page is free.",
    primary: { label: "Ask a legal question", href: ASK_HREF } satisfies SiteLink,
    secondary: { label: "Read the law", href: SITE_HREFS.acts } satisfies SiteLink,
    image: { src: "/home/blog-gratuity.webp", alt: "A factory worker shaking hands with a woman who is handing him an envelope" },
  },
  pricing: { eyebrow: "Pricing", title: "Reading the law is free", description: "A credit is used when the AI writes an answer, a summary or a draft. Opening the statute does not use a credit." },
  faq: { eyebrow: "FAQ", title: "Questions about QanoonMate and Pakistan Law Site", description: "What this page claims, and what it leaves to the other product." },
  faqItems: FAQ_ITEMS,
  blog: { title: "Guides to read next", description: "The section the answer names, and what a free answer can and cannot do." },
  posts: POSTS,
  exploreTitle: "Read the law, or open another comparison",
  explore: EXPLORE,
} satisfies FeaturePageContent;
