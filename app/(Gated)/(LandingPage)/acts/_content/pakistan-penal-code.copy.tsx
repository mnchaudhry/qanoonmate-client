import type { ActChapter, ActKeySection, ActPageContent } from "../../_components/site-kit/act-page/act-page.types";
import type { SiteBlogPost, SiteExploreLink, SiteFaqItem, SiteLink, SiteStep, SiteUseCase, SiteZFoldRow } from "../../_components/site-kit/site-kit.types";
import { SITE_HREFS } from "../../_components/site-links/site-links.constants";

const ASK_HREF = "/chat";
const PPC = SITE_HREFS.ppc;
const section = (number: string) => `${PPC}/section-${number.toLowerCase()}`;

export const PPC_TITLE = "Pakistan Penal Code (PPC) 1860: sections and chapters";

export const PPC_DESCRIPTION = "Read the Pakistan Penal Code, 1860 (PPC): what it covers, all chapters, and the most read sections such as 489-F, 420 and 506. Free to read.";

const PPC_HERO = {
  breadcrumbs: [
    { label: "Home", href: SITE_HREFS.home },
    { label: "Acts", href: SITE_HREFS.acts },
    { label: "Pakistan Penal Code", href: PPC },
  ] satisfies SiteLink[],
  badge: "Act XLV of 1860",
  title: "Pakistan Penal Code (PPC)",
  lead: "The Pakistan Penal Code, 1860 is the main criminal law of Pakistan. It defines offences such as theft, cheating and murder, and sets the punishment for each one.",
  note: "Reading the PPC on QanoonMate is free. If you are not sure which section applies to your situation, ask in plain words.",
  primary: { label: "Find a section", href: "#chapters" },
  secondary: { label: "Ask which section applies", href: ASK_HREF },
  quickLinksLabel: "Most read sections",
  quickLinks: [
    { label: "489-F", href: section("489-F") },
    { label: "420", href: section("420") },
    { label: "506", href: section("506") },
    { label: "509", href: section("509") },
    { label: "354", href: section("354") },
    { label: "380", href: section("380") },
  ] satisfies SiteLink[],
  image: { src: "/acts/ppc-hero.webp", alt: "An open green statute volume with index tabs and a green ribbon on a grey stone table, beside a pen and other law books" },
  facts: [
    { label: "Act number", value: "XLV of 1860" },
    { label: "Passed", value: "6 October 1860" },
    { label: "In force", value: "1 January 1862" },
    { label: "Applies to", value: "All of Pakistan" },
    { label: "Sections", value: "1 to 511" },
    { label: "Chapters", value: "I to XXIII" },
  ],
};

const KEY_SECTIONS: ActKeySection[] = [
  {
    number: "489-F",
    title: "Dishonestly issuing a cheque",
    summary: "A cheque given to repay a loan or meet an obligation is dishonoured, and it was issued dishonestly.",
    punishment: "Up to 3 years, a fine, or both",
    chapter: "Ch. XVIII",
    href: section("489-F"),
  },
  {
    number: "420",
    title: "Cheating and dishonestly inducing delivery of property",
    summary: "Someone is cheated into handing over property, money or a valuable document.",
    punishment: "Up to 7 years and a fine",
    chapter: "Ch. XVII",
    href: section("420"),
  },
  {
    number: "506",
    title: "Criminal intimidation",
    summary: "A person threatens harm to someone, their reputation or their property to make them act or stop acting.",
    punishment: "Up to 2 years, a fine, or both. Up to 7 years for a threat of death or grievous hurt",
    chapter: "Ch. XXII",
    href: section("506"),
  },
  {
    number: "509",
    title: "Insulting modesty or sexual harassment",
    summary: "Words, gestures or acts meant to insult a woman's modesty, including sexual harassment.",
    punishment: "Up to 3 years, a fine up to Rs. 500,000, or both",
    chapter: "Ch. XXII",
    href: section("509"),
  },
  {
    number: "354",
    title: "Assault on a woman to outrage her modesty",
    summary: "Assault or criminal force against a woman, meant to outrage her modesty.",
    punishment: "Up to 2 years, a fine, or both",
    chapter: "Ch. XVI",
    href: section("354"),
  },
  {
    number: "380",
    title: "Theft in a dwelling house",
    summary: "Theft from a building, tent or vessel used as a home or for keeping property.",
    punishment: "Up to 7 years and a fine",
    chapter: "Ch. XVII",
    href: section("380"),
  },
  {
    number: "295-C",
    title: "Derogatory remarks about the Holy Prophet",
    summary: "One of the offences relating to religion in Chapter XV. Read the wording of the section in full.",
    chapter: "Ch. XV",
    href: section("295-C"),
  },
];

const PPC_KEY_SECTIONS = {
  eyebrow: "Key sections",
  title: "The most read PPC sections",
  description: "Each section has its own page with the wording and a plain summary. The punishment shown here is the maximum the section sets.",
  sections: KEY_SECTIONS,
  linkLabel: "Read the section",
  askCard: {
    title: "Looking for another section?",
    body: "Describe what happened in plain words. The answer names the PPC section that covers it, and you read it yourself.",
    link: { label: "Ask a question", href: ASK_HREF },
  },
};

const sectionLinks = (...numbers: string[]): SiteLink[] => numbers.map((number) => ({ label: number, href: section(number) }));

const CHAPTERS: ActChapter[] = [
  { number: "I", title: "Introduction", range: "Sections 1 to 5" },
  { number: "II", title: "General explanations", range: "Sections 6 to 52-A" },
  { number: "III", title: "Of punishments", range: "Sections 53 to 75" },
  { number: "IV", title: "General exceptions", range: "Sections 76 to 106" },
  { number: "V", title: "Of abetment", range: "Sections 107 to 120" },
  { number: "V-A", title: "Criminal conspiracy", range: "Sections 120-A to 120-B" },
  { number: "VI", title: "Offences against the State", range: "Sections 121 to 130" },
  { number: "VII", title: "Offences relating to the Army, Navy and Air Force", range: "Sections 131 to 140" },
  { number: "VIII", title: "Offences against the public tranquillity", range: "Sections 141 to 160" },
  { number: "IX", title: "Offences by or relating to public servants", range: "Sections 161 to 171" },
  { number: "IX-A", title: "Offences relating to elections", range: "Sections 171-A to 171-J" },
  { number: "X", title: "Contempts of the lawful authority of public servants", range: "Sections 172 to 190" },
  { number: "XI", title: "False evidence and offences against public justice", range: "Sections 191 to 229" },
  { number: "XII", title: "Offences relating to coin and government stamps", range: "Sections 230 to 263-A" },
  { number: "XIII", title: "Offences relating to weights and measures", range: "Sections 264 to 267" },
  { number: "XIV", title: "Offences affecting public health, safety, convenience, decency and morals", range: "Sections 268 to 294" },
  { number: "XV", title: "Offences relating to religion", range: "Sections 295 to 298", keySections: sectionLinks("295-C") },
  { number: "XVI", title: "Offences affecting the human body", range: "Sections 299 to 377", keySections: sectionLinks("354") },
  { number: "XVII", title: "Offences against property", range: "Sections 378 to 462", keySections: sectionLinks("380", "420") },
  { number: "XVIII", title: "Offences relating to documents, property marks, currency notes and cheques", range: "Sections 463 to 489-F", keySections: sectionLinks("489-F") },
  { number: "XIX", title: "Criminal breach of contracts of service", range: "Sections 490 to 492" },
  { number: "XX", title: "Offences relating to marriage", range: "Sections 493 to 498" },
  { number: "XXI", title: "Of defamation", range: "Sections 499 to 502" },
  { number: "XXII", title: "Criminal intimidation, insult and annoyance", range: "Sections 503 to 510", keySections: sectionLinks("506", "509") },
  { number: "XXIII", title: "Of attempts to commit offences", range: "Section 511" },
];

const PPC_CHAPTERS = {
  eyebrow: "Chapters",
  title: "Every chapter of the PPC",
  description: "The PPC is split into chapters by type of offence. Section numbers with a letter, such as 489-F, were added to the Code after 1860.",
  chapters: CHAPTERS,
  footnote: ["How a criminal case moves, from the FIR to the trial, is in a different law: the ", { text: "Code of Criminal Procedure", href: SITE_HREFS.crpc }, "."],
};

const PPC_Z_FOLD = {
  eyebrow: "About the PPC",
  title: "How the Pakistan Penal Code works",
  description: "What the Code covers, how a section is written, and how it fits with the other criminal laws of Pakistan.",
  footerLink: { label: "Browse all Acts", href: SITE_HREFS.acts } satisfies SiteLink,
};

const PPC_ROWS: SiteZFoldRow[] = [
  {
    id: "covers",
    title: "What the PPC covers",
    paragraphs: [
      ["The PPC lists the acts that are crimes in Pakistan and the punishment for each. It covers offences against people, such as hurt and murder, offences against property, such as theft and cheating, and offences against the State and public order."],
      ["The first chapters are not offences. They define words used across the Code, list the kinds of punishment, and set out general exceptions, such as acts done in private defence, that are not crimes at all."],
    ],
    points: [["Defines each offence and its punishment."], ["Applies across all of Pakistan."], ["General exceptions are in Chapter IV."]],
    image: { src: "/home/library-acts.webp", alt: "White shelves of green statute volumes beside an open book with a green ribbon" },
    icon: "book",
    label: "Act XLV of 1860",
  },
  {
    id: "reading",
    title: "How a PPC section is written",
    paragraphs: [
      ["Many offences take two sections. One defines the offence and the next one sets the punishment. Section 378 defines theft, section 379 punishes it, and section 380 sets a higher punishment for theft in a home."],
      ["A section can also carry explanations and illustrations. Illustrations are short examples written into the Code to show how the section applies. Read them with the section, not instead of it."],
    ],
    points: [["Definition first, then punishment."], ["Illustrations show how a section applies."], ["The punishment shown is the maximum."]],
    image: { src: "/home/library-dict.webp", alt: "An open book with a green highlighter resting on a marked line" },
    icon: "scroll",
    label: "Sections 378 to 380",
  },
  {
    id: "other-laws",
    title: "The PPC, the CrPC and the law of evidence",
    paragraphs: [
      [
        "The PPC says what the offence is. The ",
        { text: "Code of Criminal Procedure", href: SITE_HREFS.crpc },
        " says how the case moves: registering an FIR, arrest, ",
        { text: "bail", href: SITE_HREFS.bail },
        " and trial. The Qanun-e-Shahadat Order, 1984 sets the rules of evidence a court applies.",
      ],
      ["A criminal case usually needs all three. An FIR names the PPC section, the police and the court follow the CrPC, and the evidence is weighed under the Qanun-e-Shahadat."],
    ],
    points: [["PPC: the offence and its punishment."], ["CrPC: the procedure, from FIR to trial."], ["Qanun-e-Shahadat: the rules of evidence."]],
    image: { src: "/home/cta-court.webp", alt: "Lawyers walking up the marble steps of a high court in the morning" },
    icon: "scale",
    link: { label: "Read the CrPC", href: SITE_HREFS.crpc },
  },
  {
    id: "changes",
    title: "How the PPC has changed since 1860",
    paragraphs: [
      ["The Code was drafted under the first Law Commission, chaired by Thomas Babington Macaulay, and was passed for British India in 1860. After 1947 it continued in Pakistan as the Pakistan Penal Code."],
      ["It has been amended many times. In 1990 the sections on murder and hurt, sections 299 to 338, were rewritten under the law of qisas and diyat. In 2010 section 509 was amended to cover sexual harassment. New offences, such as dishonestly issuing a cheque under 489-F, were added as numbered sections with letters."],
    ],
    points: [["Passed in 1860, in force from 1862."], ["Murder and hurt rewritten in 1990."], ["Lettered sections were added later."]],
    image: { src: "/home/library-case.webp", alt: "A stack of bound judgment volumes with green spines" },
    icon: "file",
  },
];

const PPC_HOW_IT_WORKS = {
  eyebrow: "How to use this page",
  title: "Find and read a PPC section in three steps",
  description: "Start from a section number if you have one. If you do not, describe what happened and ask.",
};

const PPC_STEPS: SiteStep[] = [
  {
    title: "Find the section",
    body: "Open a section from the list above, or ask which section covers what happened.",
    image: { src: "/home/how-ask.webp", alt: "An illustrated phone with an empty chat box and a green question mark" },
  },
  {
    title: "Read the wording",
    body: "Read the definition, the illustrations and the punishment, then the plain summary.",
    image: { src: "/home/how-answer.webp", alt: "An illustrated answer card tagged with a section symbol beside an open law book" },
  },
  {
    title: "Talk to a lawyer",
    body: "If it is about your own case, take the section number to a lawyer.",
    image: { src: "/home/how-next.webp", alt: "An illustrated open book beside a lawyer meeting a client" },
  },
];

const PPC_USE_CASES = {
  eyebrow: "Who reads the PPC",
  title: "Students, lawyers, complainants and businesses",
  description: "Most people open the PPC to check one section. Some need to read a whole chapter.",
  linkLabel: "See how",
};

const PPC_USE_CASE_ITEMS: SiteUseCase[] = [
  {
    title: "Law students",
    body: "Read a chapter for class, then ask for a plain summary of a section.",
    href: SITE_HREFS.forLawStudents,
    image: { src: "/home/use-students.webp", alt: "Two law students studying together with law books and a laptop" },
  },
  {
    title: "Lawyers",
    body: "Check the exact wording and punishment of a section before a hearing.",
    href: SITE_HREFS.forLawyers,
    image: { src: "/home/use-lawyers.webp", alt: "An advocate reviewing files on a laptop in a court bar room" },
  },
  {
    title: "Complainants",
    body: "See which section an FIR names, and what that section says.",
    href: SITE_HREFS.forIndividuals,
    image: { src: "/home/use-individuals.webp", alt: "A father and his daughter going through papers at home" },
  },
  {
    title: "Businesses",
    body: "Read section 489-F before acting on a cheque that bounced.",
    href: SITE_HREFS.forBusinesses,
    image: { src: "/home/use-business.webp", alt: "A business owner reading a contract in her office" },
  },
];

const PPC_CTA = {
  title: "Not sure which PPC section applies?",
  body: "Describe what happened in plain words. The answer names the section, and reading it is free.",
  primary: { label: "Ask a legal question", href: ASK_HREF } satisfies SiteLink,
  secondary: { label: "Find a lawyer", href: SITE_HREFS.lawyers } satisfies SiteLink,
  image: { src: "/home/features-lawyers.webp", alt: "An advocate in a black coat talking with a client across a desk" },
};

const PPC_PRICING = {
  eyebrow: "Pricing",
  title: "Reading the PPC is free",
  description: "You only use credits when the AI writes an answer, a summary or a draft for you.",
};

const PPC_FAQ = { eyebrow: "FAQ", title: "Questions about the PPC", description: "What the Code is, how it is organised, and what this page can and cannot tell you." };

const PPC_FAQ_ITEMS: SiteFaqItem[] = [
  { question: "What is the full form of PPC?", answer: "PPC stands for Pakistan Penal Code. Its full title is the Pakistan Penal Code, 1860, and it is Act XLV of 1860." },
  { question: "When did the Pakistan Penal Code come into force?", answer: "It was passed on 6 October 1860 and came into force on 1 January 1862. It continued in Pakistan after 1947 and has been amended many times since." },
  { question: "How many sections are in the PPC?", answer: "The sections are numbered 1 to 511, in 23 numbered chapters. Many sections were added later with a letter after the number, such as 489-F, so the real count is higher than 511." },
  { question: "What is the difference between the PPC and the CrPC?", answer: "The PPC defines offences and their punishments. The Code of Criminal Procedure sets out how a criminal case is handled, from the FIR to arrest, bail and trial." },
  { question: "Is the punishment on this page the one a court will give?", answer: "No. The punishment shown is the maximum the section allows. The court decides the actual sentence based on the facts and the evidence." },
  { question: "Is the PPC the same as the Indian Penal Code?", answer: "Both come from the same 1860 Code. Since 1947 each country has amended its own version, so many sections now read differently." },
  { question: "Is it free to read the PPC here?", answer: "Yes. Reading any section is free. A credit is used only when the AI writes an answer or a summary for you." },
  { question: "Can this page tell me if I committed an offence?", answer: "No. It shows what a section says. Whether it applies to your situation depends on your facts, which a lawyer can advise on." },
];

const PPC_BLOG = { title: "Guides on criminal law in Pakistan", description: "FIRs, cheque cases and reading the Code in Urdu." };

const PPC_POSTS: SiteBlogPost[] = [
  {
    href: "/blogs/what-is-an-fir",
    topic: "Criminal law",
    title: "What is an FIR and how to register one",
    excerpt: "What an FIR is, where to file it, and what to do if the police refuse to register it.",
    image: { src: "/home/blog-fir.webp", alt: "A police station desk at night with a register open and an application being handed over" },
  },
  {
    href: "/blogs/cheque-bounce-case",
    topic: "Cheques",
    title: "Cheque bounce case in Pakistan: what to do",
    excerpt: "What section 489-F covers, and the steps people usually take when a cheque is dishonoured.",
    image: { src: "/home/features-drafting.webp", alt: "A laptop, a signed document, a rubber stamp and green sticky notes on a desk" },
  },
  {
    href: "/blogs/ppc-in-urdu",
    topic: "PPC",
    title: "Pakistan Penal Code in Urdu",
    excerpt: "Where to read the PPC in Urdu, and how the Urdu terms match the English sections.",
    image: { src: "/home/features-library.webp", alt: "A woman in a library reading on a tablet, law books on the shelves behind her" },
  },
];

const PPC_EXPLORE_TITLE = "Other Acts to read";

const PPC_EXPLORE: SiteExploreLink[] = [
  {
    title: "Code of Criminal Procedure",
    body: "How a criminal case moves, from the FIR to bail and trial.",
    href: SITE_HREFS.crpc,
    image: { src: "/home/library-guides.webp", alt: "An illustrated path of steps leading to a courthouse" },
  },
  {
    title: "Constitution of Pakistan",
    body: "The 1973 Constitution, including the fundamental rights.",
    href: SITE_HREFS.constitution,
    image: { src: "/home/library-acts.webp", alt: "White shelves of green statute volumes" },
  },
  {
    title: "Code of Civil Procedure",
    body: "How civil suits are filed, heard and decided.",
    href: SITE_HREFS.cpc,
    image: { src: "/home/library-templates.webp", alt: "Illustrated letters and a certificate held with green paper clips" },
  },
  {
    title: "Income Tax Ordinance, 2001",
    body: "The law behind income tax, filing and NTN.",
    href: SITE_HREFS.incomeTaxOrdinance,
    image: { src: "/home/blog-tax.webp", alt: "An illustration of a calculator, coins, a salary slip and a calendar" },
  },
];

export const PAKISTAN_PENAL_CODE = {
  slug: "pakistan-penal-code",
  path: PPC,
  title: PPC_TITLE,
  description: PPC_DESCRIPTION,
  analyticsSection: "act_ppc_cta",
  legislation: { name: "Pakistan Penal Code, 1860", alternateName: "PPC", identifier: "Act XLV of 1860", datePassed: "1860-10-06" },
  hero: PPC_HERO,
  keySections: PPC_KEY_SECTIONS,
  chapters: PPC_CHAPTERS,
  zFold: PPC_Z_FOLD,
  rows: PPC_ROWS,
  howItWorks: PPC_HOW_IT_WORKS,
  steps: PPC_STEPS,
  useCases: PPC_USE_CASES,
  useCaseItems: PPC_USE_CASE_ITEMS,
  cta: PPC_CTA,
  pricing: PPC_PRICING,
  faq: PPC_FAQ,
  faqItems: PPC_FAQ_ITEMS,
  blog: PPC_BLOG,
  posts: PPC_POSTS,
  exploreTitle: PPC_EXPLORE_TITLE,
  explore: PPC_EXPLORE,
} satisfies ActPageContent;
