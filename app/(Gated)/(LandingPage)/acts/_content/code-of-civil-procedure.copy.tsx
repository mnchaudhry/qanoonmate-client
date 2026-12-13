import type { ActChapter, ActKeySection, ActPageContent } from "../../_components/site-kit/act-page/act-page.types";
import type { SiteBlogPost, SiteExploreLink, SiteFaqItem, SiteLink, SiteStep, SiteUseCase, SiteZFoldRow } from "../../_components/site-kit/site-kit.types";
import { SITE_HREFS } from "../../_components/site-links/site-links.constants";

const ASK_HREF = "/chat";
const ACT = SITE_HREFS.cpc;
const section = (number: string) => `${ACT}/section-${number.toLowerCase()}`;

const HERO = {
  breadcrumbs: [
    { label: "Home", href: SITE_HREFS.home },
    { label: "Acts", href: SITE_HREFS.acts },
    { label: "Code of Civil Procedure", href: ACT },
  ] satisfies SiteLink[],
  badge: "Act V of 1908",
  title: "Code of Civil Procedure (CPC)",
  lead: "CPC is the short name for the Code of Civil Procedure, 1908, the law that sets out how a civil suit is filed, heard and decided in Pakistan.",
  note: "Reading the CPC on QanoonMate is free. If you are not sure which section or Order covers your suit, ask in plain words.",
  primary: { label: "Find a section", href: "#chapters" },
  secondary: { label: "Ask which section applies", href: ASK_HREF },
  quickLinksLabel: "Most read provisions",
  quickLinks: [
    { label: "9", href: section("9") },
    { label: "11", href: section("11") },
    { label: "20", href: section("20") },
    { label: "Order VII", href: section("order-7") },
    { label: "Order XXXVII", href: section("order-37") },
    { label: "Order XXXIX", href: section("order-39") },
  ] satisfies SiteLink[],
  image: { src: "/home/features-library.webp", alt: "A woman in a library reading on a tablet, law books on the shelves behind her" },
  facts: [
    { label: "Act number", value: "V of 1908" },
    { label: "Passed", value: "21 March 1908" },
    { label: "In force", value: "1 January 1909" },
    { label: "Applies to", value: "The whole of Pakistan" },
    { label: "Body", value: "Sections on suits, execution and appeals" },
    { label: "First Schedule", value: "The Orders, from pleadings to execution" },
  ],
};

const KEY_SECTIONS: ActKeySection[] = [
  {
    number: "9",
    title: "Courts to try all civil suits unless barred",
    summary: "A civil court tries all suits of a civil nature, unless a law bars that suit.",
    chapter: "Part I",
    href: section("9"),
  },
  {
    number: "11",
    title: "Res judicata",
    summary: "A court will not try an issue that was directly and substantially in issue in a former suit between the same parties, and was heard and finally decided.",
    chapter: "Part I",
    href: section("11"),
  },
  {
    number: "20",
    title: "Where the suit is filed",
    summary: "Other suits are filed where the defendant resides, or where a part of the cause of action arose.",
    chapter: "Part I",
    href: section("20"),
  },
  {
    number: "O. VII",
    title: "The plaint",
    summary: "Order VII says what the plaint must contain, including the facts, the relief, and the description of the property when the suit is about land.",
    chapter: "Order VII",
    href: section("order-7"),
  },
  {
    number: "O. VIII",
    title: "The written statement",
    summary: "Order VIII is the defendant's written statement: the new facts that must be pleaded, and the denial of the plaint.",
    chapter: "Order VIII",
    href: section("order-8"),
  },
  {
    number: "O. 37",
    title: "Summary procedure on negotiable instruments",
    summary: "Order XXXVII is the summary suit on a bill of exchange, a promissory note, or a written contract for a debt. The defendant needs leave to defend.",
    chapter: "Order XXXVII",
    href: section("order-37"),
  },
  {
    number: "O. 39",
    title: "Temporary injunctions",
    summary: "Order XXXIX is the temporary injunction. A court may restrain a party while the suit is pending, on the terms the Order sets out.",
    chapter: "Order XXXIX",
    href: section("order-39"),
  },
];

const KEY = {
  eyebrow: "Key provisions",
  title: "The CPC sections and Orders people open",
  description: "The body of the Code is in numbered sections. The day-to-day steps of a suit are in the Orders of the First Schedule. Each one linked here has its own page.",
  sections: KEY_SECTIONS,
  linkLabel: "Read it",
  askCard: {
    title: "Looking for another provision?",
    body: "Describe the suit in plain words. The answer names the section or the Order, and you read it yourself.",
    link: { label: "Ask a question", href: ASK_HREF },
  },
};

const CHAPTERS: ActChapter[] = [
  { number: "Pre", title: "Preliminary", range: "Sections 1 to 8" },
  {
    number: "I",
    title: "Suits in general",
    range: "Sections 9 to 35-A",
    keySections: [
      { label: "9", href: section("9") },
      { label: "11", href: section("11") },
      { label: "20", href: section("20") },
    ],
  },
  { number: "II", title: "Execution", range: "Sections 36 to 74" },
  { number: "III", title: "Incidental proceedings", range: "Sections 75 to 78" },
  { number: "IV", title: "Suits in particular cases", range: "Sections 79 to 88" },
  { number: "V", title: "Special proceedings", range: "Sections 89 to 93" },
  { number: "VI", title: "Supplemental proceedings", range: "Sections 94 to 95" },
  { number: "VII", title: "Appeals", range: "Sections 96 to 112" },
  { number: "VIII", title: "Reference, review and revision", range: "Sections 113 to 115" },
  { number: "IX", title: "Special provisions relating to High Courts", range: "Sections 116 to 120" },
  { number: "X", title: "Rules", range: "Sections 121 to 131" },
  { number: "XI", title: "Miscellaneous", range: "Sections 132 to 158" },
];

const CHAPTERS_BLOCK = {
  eyebrow: "Parts",
  title: "The parts of the CPC, and the Orders",
  description:
    "The sections are arranged in parts. The First Schedule then sets out the Orders: the plaint is Order VII, the written statement is Order VIII, execution of decrees is Order XXI, summary suits are Order XXXVII, and temporary injunctions are Order XXXIX.",
  chapters: CHAPTERS,
  footnote: ["Whether the promise being sued on is a contract is a different law: the ", { text: "Contract Act, 1872", href: SITE_HREFS.contractAct }, "."],
};

const Z_FOLD = {
  eyebrow: "About the CPC",
  title: "How the Code of Civil Procedure works",
  description: "What a civil suit is, where the Orders sit, and how this Code differs from the CrPC.",
  footerLink: { label: "Browse all Acts", href: SITE_HREFS.acts } satisfies SiteLink,
};

const ROWS: SiteZFoldRow[] = [
  {
    id: "covers",
    title: "What the CPC covers",
    paragraphs: [
      [
        "The CPC is the procedure of the civil courts. Section 9 says those courts try suits of a civil nature unless a law bars the suit. The rest of the Code covers where the suit is filed, the decree, execution, and appeals.",
      ],
      ["A civil suit asks the court to enforce a right, such as a debt, a property claim, or an injunction. It is not a prosecution for an offence."],
    ],
    points: [["Section 9 opens the civil courts."], ["Part II is execution of the decree."], ["Part VII is appeals."]],
    image: { src: "/home/library-templates.webp", alt: "Illustrated letters and a certificate held with green paper clips" },
    icon: "book",
    label: "Act V of 1908",
  },
  {
    id: "orders",
    title: "Sections and Orders do different jobs",
    paragraphs: [
      ["The numbered sections state the powers. Section 11 is res judicata. Section 20 is one of the rules on the court in which the suit is filed."],
      [
        "The Orders in the First Schedule set the steps. Order VII is the plaint. Order VIII is the written statement. Order XXXIX is a temporary injunction. When someone says 'CPC Order 7', they mean that schedule, not section 7.",
      ],
    ],
    points: [["Sections state the power."], ["Orders state the step."], ["Order VII is the plaint, not section 7."]],
    image: { src: "/home/cta-court.webp", alt: "Lawyers walking up the marble steps of a high court in the morning" },
    icon: "scroll",
    label: "Order VII and Order VIII",
  },
  {
    id: "injunction",
    title: "A temporary injunction is Order XXXIX",
    paragraphs: [
      [
        "People often ask for a stay at the start of a suit. In the CPC, a temporary injunction is Order XXXIX. The court can restrain a party while the suit is pending, on the terms that Order sets out.",
      ],
      ["A summary suit on a cheque, a promissory note, or a written promise to pay is a different Order. That is Order XXXVII, and the defendant has to seek leave to defend."],
    ],
    points: [["Order XXXIX: a temporary injunction."], ["Order XXXVII: a summary suit on a written debt."], ["Leave to defend is part of Order XXXVII."]],
    image: { src: "/home/features-drafting.webp", alt: "A laptop, a signed document, a rubber stamp and green sticky notes on a desk" },
    icon: "file",
    link: { label: "Read Order XXXIX", href: section("order-39") },
  },
  {
    id: "crpc",
    title: "The CPC is not the CrPC",
    paragraphs: [
      ["CPC means the Code of Civil Procedure. The ", { text: "Code of Criminal Procedure", href: SITE_HREFS.crpc }, " is the CrPC, and it governs FIRs, bail and criminal trials."],
      [
        "A broken contract is usually a CPC suit, and the promise itself is read under the ",
        { text: "Contract Act", href: SITE_HREFS.contractAct },
        ". A prosecution for cheating is a CrPC case, and the offence is in the Pakistan Penal Code.",
      ],
    ],
    points: [["CPC: civil suits."], ["CrPC: criminal cases."], ["The Contract Act: whether the promise is a contract."]],
    image: { src: "/home/library-dict.webp", alt: "An open book with a green highlighter resting on a marked line" },
    icon: "scale",
    link: { label: "Read the Contract Act", href: SITE_HREFS.contractAct },
  },
];

const HOW = { eyebrow: "How to use this page", title: "Find a CPC section or an Order", description: "Start from the section or the Order number if the plaint or the order names one." };

const STEPS: SiteStep[] = [
  {
    title: "Find the provision",
    body: "Open a section or an Order from the list above, or ask which one covers the suit.",
    image: { src: "/home/how-ask.webp", alt: "An illustrated phone with an empty chat box and a green question mark" },
  },
  {
    title: "Read the wording",
    body: "Read the section or the rules in the Order, then the plain summary.",
    image: { src: "/home/how-answer.webp", alt: "An illustrated answer card tagged with a section symbol beside an open law book" },
  },
  {
    title: "Talk to a lawyer",
    body: "If it is about your own suit, take the section or the Order number to a lawyer.",
    image: { src: "/home/how-next.webp", alt: "An illustrated open book beside a lawyer meeting a client" },
  },
];

const USE = {
  eyebrow: "Who reads the CPC",
  title: "Litigants, lawyers, students and businesses",
  description: "Most people open the CPC to check where to file, what the plaint needs, or whether a temporary injunction is available.",
  linkLabel: "See how",
};

const USE_ITEMS: SiteUseCase[] = [
  {
    title: "People filing a suit",
    body: "Read section 20 on the court, and Order VII on what the plaint must say.",
    href: SITE_HREFS.forIndividuals,
    image: { src: "/home/use-individuals.webp", alt: "A father and his daughter going through papers at home" },
  },
  {
    title: "Businesses",
    body: "Read Order XXXVII before filing a summary suit on a written debt.",
    href: SITE_HREFS.forBusinesses,
    image: { src: "/home/use-business.webp", alt: "A business owner reading a contract in her office" },
  },
  {
    title: "Lawyers",
    body: "Check the exact rule in the Order before a hearing on an injunction or a decree.",
    href: SITE_HREFS.forLawyers,
    image: { src: "/home/use-lawyers.webp", alt: "An advocate reviewing files on a laptop in a court bar room" },
  },
  {
    title: "Law students",
    body: "Read a part for class, then ask for a plain summary of one Order.",
    href: SITE_HREFS.forLawStudents,
    image: { src: "/home/use-students.webp", alt: "Two law students studying together with law books and a laptop" },
  },
];

const CTA = {
  title: "Not sure which CPC provision applies?",
  body: "Describe the suit in plain words. The answer names the section or the Order, and reading it is free.",
  primary: { label: "Ask a legal question", href: ASK_HREF } satisfies SiteLink,
  secondary: { label: "Find a lawyer", href: SITE_HREFS.lawyers } satisfies SiteLink,
  image: { src: "/home/features-lawyers.webp", alt: "An advocate in a black coat talking with a client across a desk" },
};

const PRICING = { eyebrow: "Pricing", title: "Reading the CPC is free", description: "You only use credits when the AI writes an answer, a summary or a draft for you." };

const FAQ = { eyebrow: "FAQ", title: "Questions about the CPC", description: "What the Code is, how the Orders differ from the sections, and what this page can and cannot tell you." };

const FAQ_ITEMS: SiteFaqItem[] = [
  { question: "What is the full form of CPC?", answer: "On this page, CPC means the Code of Civil Procedure, 1908. It is Act V of 1908, the procedure for civil suits in Pakistan." },
  { question: "When did the CPC come into force?", answer: "It was passed on 21 March 1908 and came into force on 1 January 1909. It extends to the whole of Pakistan." },
  {
    question: "What is the difference between a section and an Order?",
    answer: "The sections are the body of the Act. The Orders are in the First Schedule and set out the steps, such as the plaint in Order VII and the written statement in Order VIII.",
  },
  { question: "Is the CPC the same as the CrPC?", answer: "No. The CPC governs civil suits. The Code of Criminal Procedure governs criminal cases, from the FIR to trial and bail." },
  { question: "Which Order is a temporary injunction?", answer: "Order XXXIX. A summary suit on a bill, a note, or a written contract to pay is Order XXXVII." },
  { question: "Is it free to read the CPC here?", answer: "Yes. Reading a section or an Order is free. A credit is used only when the AI writes an answer or a summary for you." },
  {
    question: "Can this page say whether I will win the suit?",
    answer: "No. It shows what the Code says about the procedure. The result depends on the facts and the evidence, which a lawyer can advise on.",
  },
];

const BLOG = { title: "Guides that sit next to a civil suit", description: "Stay orders, a suit for money, and contempt of court." };

const POSTS: SiteBlogPost[] = [
  {
    href: "/blogs/stay-order",
    topic: "Injunctions",
    title: "Stay order: when courts grant one",
    excerpt: "What people mean by a stay, and where a temporary injunction sits in the CPC.",
    image: { src: "/home/features-summarizer.webp", alt: "A stack of judgment pages turning into a one-page summary card" },
  },
  {
    href: "/blogs/suit-for-recovery-of-money",
    topic: "Suits",
    title: "Suit for recovery of money",
    excerpt: "The civil suit filed when money under an agreement is not paid.",
    image: { src: "/home/blog-gratuity.webp", alt: "A factory worker shaking hands with a woman who is handing him an envelope" },
  },
  {
    href: "/blogs/contempt-of-court",
    topic: "Courts",
    title: "Contempt of court in Pakistan",
    excerpt: "What contempt of court is, and how it differs from an ordinary civil suit.",
    image: { src: "/home/library-guides.webp", alt: "An illustrated path of steps leading to a courthouse" },
  },
];

const EXPLORE: SiteExploreLink[] = [
  {
    title: "Contract Act, 1872",
    body: "When an agreement is a contract, before anyone files a suit on it.",
    href: SITE_HREFS.contractAct,
    image: { src: "/home/library-acts.webp", alt: "White shelves of green statute volumes beside an open book with a green ribbon" },
  },
  {
    title: "Code of Criminal Procedure",
    body: "The procedure for a criminal case, which is not a civil suit.",
    href: SITE_HREFS.crpc,
    image: { src: "/home/features-ask.webp", alt: "An illustrated phone with a question, a green reply, a law book and a small set of scales" },
  },
  {
    title: "Constitution of Pakistan",
    body: "The 1973 Constitution, including the right to be dealt with in accordance with law.",
    href: SITE_HREFS.constitution,
    image: { src: "/features/legal-ai-chat/hero.webp", alt: "A woman reading a green chat reply on her phone, beside a law book with a green ribbon" },
  },
  {
    title: "Pakistan Penal Code",
    body: "The criminal offences. Cheating is not the same claim as a civil suit for money.",
    href: SITE_HREFS.ppc,
    image: { src: "/home/blog-fir.webp", alt: "A police station desk at night with a register open and an application being handed over" },
  },
];

export const CODE_OF_CIVIL_PROCEDURE = {
  slug: "code-of-civil-procedure",
  path: ACT,
  title: "CPC: the Code of Civil Procedure",
  description: "CPC is the Code of Civil Procedure, 1908, the law for civil suits in Pakistan. Read how a suit is filed, heard and executed. Free to read.",
  analyticsSection: "act_cpc_cta",
  legislation: { name: "Code of Civil Procedure, 1908", alternateName: "CPC", identifier: "Act V of 1908", datePassed: "1908-03-21" },
  hero: HERO,
  keySections: KEY,
  chapters: CHAPTERS_BLOCK,
  zFold: Z_FOLD,
  rows: ROWS,
  howItWorks: HOW,
  steps: STEPS,
  useCases: USE,
  useCaseItems: USE_ITEMS,
  cta: CTA,
  pricing: PRICING,
  faq: FAQ,
  faqItems: FAQ_ITEMS,
  blog: BLOG,
  posts: POSTS,
  exploreTitle: "Other Acts to read",
  explore: EXPLORE,
} satisfies ActPageContent;
