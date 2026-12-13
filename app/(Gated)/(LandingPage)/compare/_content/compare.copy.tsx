import type { FeaturePageContent } from "../../_components/site-kit/feature-page/feature-page.types";
import type { SiteBlogPost, SiteExploreLink, SiteFaqItem, SiteLink, SiteStep, SiteUseCase, SiteZFoldRow } from "../../_components/site-kit/site-kit.types";
import { SITE_HREFS } from "../../_components/site-links/site-links.constants";

const ASK_HREF = "/chat";

const HERO = {
  breadcrumbs: [
    { label: "Home", href: SITE_HREFS.home },
    { label: "Compare", href: SITE_HREFS.compare },
  ] satisfies SiteLink[],
  title: "Compare QanoonMate with other legal tools",
  lead: "Compare QanoonMate with other legal tools by what this site does: an answer names a Pakistani statute or judgment, and you open that page.",
  note: "A search for another product's name belongs on that product's site. These pages explain QanoonMate.",
  primary: { label: "Ask a legal question", href: ASK_HREF },
  secondary: { label: "Read the law", href: SITE_HREFS.acts },
  image: { src: "/home/blog-fir.webp", alt: "A police station desk at night, a register open and a paper being handed over" },
  example: {
    question: "What should I compare?",
    paragraphs: [
      "Compare the thing you can check here. On QanoonMate the reply names an Act, a section or a judgment, and that page opens in this library.",
      "Reading that page is free. A credit pays for the AI answer. The answer is not legal advice on your case.",
    ],
    source: { label: "Ask a legal question", href: SITE_HREFS.legalAiChat },
  },
};

const ROWS: SiteZFoldRow[] = [
  {
    id: "digilawyer",
    title: "DigiLawyer",
    paragraphs: [
      ["DigiLawyer is a separate product. This page does not list its features or its price."],
      ["On QanoonMate you ask in plain words, the reply names a statute in the ", { text: "law library", href: SITE_HREFS.acts }, ", and you read that statute."],
    ],
    points: [["Their name belongs on their site."], ["Here, the section is named."], ["You read the section yourself."]],
    image: { src: "/home/features-drafting.webp", alt: "A laptop, an agreement on stamp paper, a rubber stamp and green sticky notes" },
    link: { label: "QanoonMate and DigiLawyer", href: SITE_HREFS.vsDigilawyer },
  },
  {
    id: "pls",
    title: "Pakistan Law Site and Pakistan Law Bot",
    paragraphs: [
      ["Pakistan Law Site and Pakistan Law Bot are separate products. A search for either name leads to that product."],
      ["QanoonMate's library includes the ", { text: "Pakistan Penal Code", href: SITE_HREFS.ppc }, ", the Codes of procedure, the Constitution, and the tax, company and contract statutes."],
    ],
    points: [["Each product has its own site."], ["The Acts here open as their own pages."], ["Reading them is free."]],
    image: { src: "/home/features-library.webp", alt: "A woman in a library reading on a tablet, law books on the shelves behind her" },
    link: { label: "QanoonMate and Pakistan Law Site", href: SITE_HREFS.vsPakistanLawSite },
  },
  {
    id: "qanoonai",
    title: "QanoonAI",
    paragraphs: [["QanoonAI is a separate product. This page does not review it."], ["What you can check here is the answer that names a section, and the section you then open."]],
    points: [["We do not speak for QanoonAI."], ["The named section opens here."], ["A credit pays for the answer."]],
    image: { src: "/home/library-guides.webp", alt: "An illustrated path of five steps leading to a courthouse and a signed paper" },
    link: { label: "QanoonMate and QanoonAI", href: SITE_HREFS.vsQanoonai },
  },
  {
    id: "chatgpt",
    title: "ChatGPT",
    paragraphs: [
      ["ChatGPT answers questions on many subjects. QanoonMate is for Pakistani law in this library."],
      ["A reply here names a statute or a judgment you can open on this site, such as the ", { text: "Constitution", href: SITE_HREFS.constitution }, ". Reading that page is free."],
    ],
    points: [["ChatGPT is a general chat."], ["The source here is a page you open."], ["That page is the text you read."]],
    image: { src: "/home/library-templates.webp", alt: "Illustrated letters and a certificate held with green paper clips" },
    link: { label: "QanoonMate and ChatGPT", href: SITE_HREFS.vsChatgpt },
  },
];

const STEPS: SiteStep[] = [
  {
    title: "Open the product you had in mind",
    body: "DigiLawyer, Pakistan Law Site, Pakistan Law Bot, QanoonAI or ChatGPT.",
    image: { src: "/home/how-ask.webp", alt: "An illustrated phone with an empty chat box and a green question mark" },
  },
  {
    title: "Read what you can check here",
    body: "The reply names a statute or a judgment in this library.",
    image: { src: "/home/how-answer.webp", alt: "An illustrated answer card tagged with a section symbol beside an open law book" },
  },
  { title: "Open that page", body: "Reading it is free. Your own case still needs a lawyer.", image: { src: "/home/how-next.webp", alt: "An illustrated open book beside a lawyer meeting a client" } },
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
  { question: "Do these pages review the other product?", answer: "No. They explain what QanoonMate does. The other product's site speaks for itself." },
  { question: "Why is the other product's name on the page?", answer: "So you can find this explanation after you have been looking at that product." },
  { question: "Is the law free to read here?", answer: "Yes. A credit pays for the AI answer, summary or draft." },
  { question: "Is this legal advice?", answer: "No. The chat names a source. A lawyer advises on your own case." },
  { question: "Does QanoonMate quote income tax rates?", answer: "No. Read the current Schedule with the section. Rates change with the Finance Act." },
  { question: "Where do I ask?", answer: "Open the chat, type the question, and then open the statute or judgment the reply names." },
];

const POSTS: SiteBlogPost[] = [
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
  {
    href: "/blogs/pre-arrest-bail",
    topic: "Bail",
    title: "Pre-arrest bail in Pakistan",
    excerpt: "What pre-arrest bail is, and the Code of Criminal Procedure section people open first.",
    image: { src: "/features/legal-ai-chat/hero.webp", alt: "A woman reading a green chat reply on her phone, beside a law book with a green ribbon" },
  },
];

const EXPLORE: SiteExploreLink[] = [
  {
    title: "Ask a legal question",
    body: "The reply names the statute or the judgment.",
    href: SITE_HREFS.legalAiChat,
    image: { src: "/home/library-acts.webp", alt: "White shelves of green statute volumes beside an open book with a green ribbon" },
  },
  {
    title: "Browse the Acts",
    body: "The Penal Code, the Codes, the Constitution, tax, companies and contracts.",
    href: SITE_HREFS.acts,
    image: { src: "/home/library-dict.webp", alt: "An open book with a green highlighter resting on a marked line" },
  },
  {
    title: "QanoonMate and ChatGPT",
    body: "A general chat, and a library page you can open.",
    href: SITE_HREFS.vsChatgpt,
    image: { src: "/home/cta-court.webp", alt: "Lawyers walking up the marble steps of a high court in the morning" },
  },
  {
    title: "QanoonMate and DigiLawyer",
    body: "What you can read here if you have been looking at DigiLawyer.",
    href: SITE_HREFS.vsDigilawyer,
    image: { src: "/home/features-lawyers.webp", alt: "An advocate in a black coat talking with a client across a desk, a green plant by the window" },
  },
];

export const COMPARE_HUB = {
  slug: "compare",
  path: SITE_HREFS.compare,
  title: "Compare QanoonMate with other legal tools",
  description: "See what QanoonMate does if you are also looking at DigiLawyer, Pakistan Law Site, Pakistan Law Bot, QanoonAI or ChatGPT.",
  sectionId: "compare",
  analyticsSection: "compare_cta",
  hero: HERO,
  zFold: {
    eyebrow: "Five pages",
    title: "Each page says what QanoonMate does",
    description: "These pages do not speak for the other product. They show the statute you can open here.",
    footerLink: { label: "Ask a legal question", href: ASK_HREF } satisfies SiteLink,
  },
  rows: ROWS,
  howItWorks: { eyebrow: "How it works", title: "How to use these pages", description: "Pick the product you were comparing, read what QanoonMate does, then ask a question and open the source." },
  steps: STEPS,
  useCases: { eyebrow: "Who it is for", title: "Who these pages are for", description: "Lawyers, students, businesses and families comparing tools before they ask.", linkLabel: "Open the page" },
  useCaseItems: USE_CASE_ITEMS,
  cta: {
    title: "Ask, then open the statute",
    body: "The reply names the Act or the judgment. You read that page here. Reading it is free.",
    primary: { label: "Ask a legal question", href: ASK_HREF } satisfies SiteLink,
    secondary: { label: "Read the law", href: SITE_HREFS.acts } satisfies SiteLink,
    image: { src: "/home/features-ask.webp", alt: "An illustrated phone with a question, a green reply, a law book and a small set of scales" },
  },
  pricing: { eyebrow: "Pricing", title: "Reading the law is free", description: "A credit is used when the AI writes an answer, a summary or a draft. Opening the statute does not use a credit." },
  faq: { eyebrow: "FAQ", title: "Questions about these comparisons", description: "What the pages claim, and what they leave to the other product." },
  faqItems: FAQ_ITEMS,
  blog: { title: "Guides to read with the comparison", description: "What a free answer covers, and how to read the section it names." },
  posts: POSTS,
  exploreTitle: "The chat, the library, and the five comparisons",
  explore: EXPLORE,
} satisfies FeaturePageContent;
