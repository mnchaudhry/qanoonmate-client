import type { FeaturePageContent } from "../../_components/site-kit/feature-page/feature-page.types";
import type { SiteBlogPost, SiteExploreLink, SiteFaqItem, SiteLink, SiteStep, SiteUseCase, SiteZFoldRow } from "../../_components/site-kit/site-kit.types";
import { SITE_HREFS } from "../../_components/site-links/site-links.constants";

const ASK_HREF = "/chat";

const HERO = {
  breadcrumbs: [
    { label: "Home", href: SITE_HREFS.home },
    { label: "Compare", href: SITE_HREFS.compare },
    { label: "DigiLawyer", href: SITE_HREFS.vsDigilawyer },
  ] satisfies SiteLink[],
  title: "QanoonMate compared with DigiLawyer",
  lead: "QanoonMate compared with DigiLawyer starts from what you can do here: ask, then open the statute or judgment the answer names.",
  note: "DigiLawyer is a separate product. This page explains what you can do on QanoonMate. It does not list their features or their price.",
  primary: { label: "Ask a legal question", href: ASK_HREF },
  secondary: { label: "Read the law", href: SITE_HREFS.acts },
  image: { src: "/home/features-drafting.webp", alt: "A laptop, an agreement on stamp paper, a rubber stamp and green sticky notes" },
  example: {
    question: "What happens if I ask about a bounced cheque?",
    paragraphs: ["The reply names Pakistan Penal Code, section 489-F, when that is the section.", "Open it and read the wording. DigiLawyer's own site is the place to see what DigiLawyer answers."],
    source: { label: "Pakistan Penal Code", href: SITE_HREFS.ppc },
  },
};

const ROWS: SiteZFoldRow[] = [
  {
    id: "ask",
    title: "Ask, and get a named section",
    paragraphs: [
      ["Type the question in plain words. The reply names the Act and the section, or the judgment."],
      ["A cheque question often names ", { text: "section 489-F", href: SITE_HREFS.ppc }, ". Open that section and read the wording."],
    ],
    points: [["The section is named."], ["The page opens here."], ["You read the wording."]],
    image: { src: "/home/features-library.webp", alt: "A woman in a library reading on a tablet, law books on the shelves behind her" },
    link: { label: "Ask a legal question", href: ASK_HREF },
  },
  {
    id: "library",
    title: "The library you can open",
    paragraphs: [
      [
        "The ",
        { text: "law library", href: SITE_HREFS.acts },
        " includes the Penal Code, both procedure Codes, the Constitution, the Income Tax Ordinance, the Companies Act, the Contract Act and PECA.",
      ],
      ["Each of those has its own page. Reading the page does not use a credit."],
    ],
    points: [["Each Act has its own page."], ["Sections are linked from that page."], ["Reading is free."]],
    image: { src: "/home/library-guides.webp", alt: "An illustrated path of five steps leading to a courthouse and a signed paper" },
    link: { label: "Browse the Acts", href: SITE_HREFS.acts },
  },
  {
    id: "theirs",
    title: "DigiLawyer speaks for DigiLawyer",
    paragraphs: [
      ["A search for the DigiLawyer name belongs on DigiLawyer's site. This page does not review their product, their price, or their answers."],
      ["What you can judge here is a reply on QanoonMate and the statute it points to."],
    ],
    points: [["We do not list their features."], ["We do not list their price."], ["You can read our source yourself."]],
    image: { src: "/home/library-templates.webp", alt: "Illustrated letters and a certificate held with green paper clips" },
  },
  {
    id: "lawyer",
    title: "Your own case still needs a lawyer",
    paragraphs: [
      ["Neither a chat on this site nor a page about another product is advice on your facts."],
      ["Book a ", { text: "lawyer", href: SITE_HREFS.lawyers }, " and take the named section to the meeting."],
    ],
    points: [["The chat explains the section."], ["Advice on your facts is a lawyer's."], ["You can book from the lawyers page."]],
    image: { src: "/home/features-ask.webp", alt: "An illustrated phone with a question, a green reply, a law book and a small set of scales" },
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
  { question: "Does this page say DigiLawyer is better or worse?", answer: "No. It does not review DigiLawyer. It says what you can do on QanoonMate." },
  { question: "What does a QanoonMate answer include?", answer: "The Act, section or judgment it used, so you can open that page and read it." },
  { question: "Why mention DigiLawyer at all?", answer: "People looking at DigiLawyer sometimes want a plain account of what QanoonMate does." },
  { question: "Is reading an Act free?", answer: "Yes. A credit is used when the AI writes an answer, a summary or a draft." },
  { question: "Is this legal advice?", answer: "No. The chat names a source. A lawyer advises on your own case." },
  { question: "Do you quote tax rates?", answer: "No. Rates sit in the Schedules and change with the Finance Act. Read the current Schedule with the section." },
];

const POSTS: SiteBlogPost[] = [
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
  {
    href: "/blogs/how-to-file-income-tax-return",
    topic: "Tax return",
    title: "How to file an income tax return on IRIS",
    excerpt: "The return under the Income Tax Ordinance, and why the rate still sits in the current Schedule.",
    image: { src: "/home/library-acts.webp", alt: "White shelves of green statute volumes beside an open book with a green ribbon" },
  },
];

const EXPLORE: SiteExploreLink[] = [
  {
    title: "Ask a legal question",
    body: "The reply names the statute or the judgment.",
    href: SITE_HREFS.legalAiChat,
    image: { src: "/home/library-dict.webp", alt: "An open book with a green highlighter resting on a marked line" },
  },
  {
    title: "Pakistan Penal Code",
    body: "Open the section the reply named.",
    href: SITE_HREFS.ppc,
    image: { src: "/home/cta-court.webp", alt: "Lawyers walking up the marble steps of a high court in the morning" },
  },
  {
    title: "All comparisons",
    body: "Pakistan Law Site, Pakistan Law Bot, QanoonAI and ChatGPT.",
    href: SITE_HREFS.compare,
    image: { src: "/home/features-lawyers.webp", alt: "An advocate in a black coat talking with a client across a desk, a green plant by the window" },
  },
  {
    title: "For lawyers",
    body: "Ask for the section, then read it before you cite it.",
    href: SITE_HREFS.forLawyers,
    image: { src: "/home/blog-fir.webp", alt: "A police station desk at night, a register open and a paper being handed over" },
  },
];

export const COMPARE_DIGILAWYER = {
  slug: "digilawyer",
  path: SITE_HREFS.vsDigilawyer,
  title: "QanoonMate compared with DigiLawyer",
  description: "QanoonMate compared with DigiLawyer: ask here and open the Pakistani statute or judgment the answer names. Reading that page is free.",
  sectionId: "digilawyer",
  analyticsSection: "compare_digilawyer_cta",
  hero: HERO,
  zFold: {
    eyebrow: "On QanoonMate",
    title: "What you can check here, beside DigiLawyer",
    description: "The other product's site speaks for that product. These four points are things you can do on this site.",
    footerLink: { label: "All comparisons", href: SITE_HREFS.compare } satisfies SiteLink,
  },
  rows: ROWS,
  howItWorks: {
    eyebrow: "How it works",
    title: "Ask here, then read the page it names",
    description: "You can look at DigiLawyer on its own site. Here, the next step is the statute or the judgment.",
  },
  steps: STEPS,
  useCases: { eyebrow: "Who it is for", title: "Who asks this question", description: "Lawyers, students, businesses and families use the same library.", linkLabel: "Open the page" },
  useCaseItems: USE_CASE_ITEMS,
  cta: {
    title: "Ask the question on QanoonMate",
    body: "The reply names a statute or a judgment in this library. Reading that page is free.",
    primary: { label: "Ask a legal question", href: ASK_HREF } satisfies SiteLink,
    secondary: { label: "Read the law", href: SITE_HREFS.acts } satisfies SiteLink,
    image: { src: "/home/features-summarizer.webp", alt: "A stack of judgment pages turning into a one-page summary card" },
  },
  pricing: { eyebrow: "Pricing", title: "Reading the law is free", description: "A credit is used when the AI writes an answer, a summary or a draft. Opening the statute does not use a credit." },
  faq: { eyebrow: "FAQ", title: "Questions about QanoonMate and DigiLawyer", description: "What this page claims, and what it leaves to the other product." },
  faqItems: FAQ_ITEMS,
  blog: { title: "Guides to read next", description: "The section the answer names, and what a free answer can and cannot do." },
  posts: POSTS,
  exploreTitle: "Read the law, or open another comparison",
  explore: EXPLORE,
} satisfies FeaturePageContent;
