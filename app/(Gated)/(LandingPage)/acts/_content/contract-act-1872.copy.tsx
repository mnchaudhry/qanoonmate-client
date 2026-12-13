import type { ActChapter, ActKeySection, ActPageContent } from "../../_components/site-kit/act-page/act-page.types";
import type { SiteBlogPost, SiteExploreLink, SiteFaqItem, SiteLink, SiteStep, SiteUseCase, SiteZFoldRow } from "../../_components/site-kit/site-kit.types";
import { SITE_HREFS } from "../../_components/site-links/site-links.constants";

const ASK_HREF = "/chat";
const ACT = SITE_HREFS.contractAct;
const section = (number: string) => `${ACT}/section-${number.toLowerCase()}`;

const HERO = {
  breadcrumbs: [
    { label: "Home", href: SITE_HREFS.home },
    { label: "Acts", href: SITE_HREFS.acts },
    { label: "Contract Act", href: ACT },
  ] satisfies SiteLink[],
  badge: "Act IX of 1872",
  title: "Contract Act, 1872",
  lead: "The Contract Act, 1872 is the law that says when an agreement is a contract in Pakistan, and what follows if a party does not perform it.",
  note: "Reading the Contract Act on QanoonMate is free. If you are not sure which section covers your agreement, ask in plain words.",
  primary: { label: "Find a section", href: "#chapters" },
  secondary: { label: "Ask which section applies", href: ASK_HREF },
  quickLinksLabel: "Most read sections",
  quickLinks: [
    { label: "10", href: section("10") },
    { label: "11", href: section("11") },
    { label: "23", href: section("23") },
    { label: "73", href: section("73") },
    { label: "126", href: section("126") },
    { label: "182", href: section("182") },
  ] satisfies SiteLink[],
  image: { src: "/home/library-acts.webp", alt: "White shelves of green statute volumes beside an open book with a green ribbon" },
  facts: [
    { label: "Act number", value: "IX of 1872" },
    { label: "Passed", value: "25 April 1872" },
    { label: "In force", value: "1 September 1872" },
    { label: "Applies to", value: "The whole of Pakistan" },
    { label: "Opens with", value: "When an agreement is a contract" },
    { label: "Also covers", value: "Guarantee, bailment and agency" },
  ],
};

const KEY_SECTIONS: ActKeySection[] = [
  {
    number: "10",
    title: "What agreements are contracts",
    summary: "An agreement is a contract when competent parties make it by free consent, for a lawful consideration and a lawful object, and the Act does not declare it void.",
    chapter: "Ch. II",
    href: section("10"),
  },
  {
    number: "11",
    title: "Who are competent to contract",
    summary: "A person can contract if he has reached the age of majority, is of sound mind, and is not disqualified by any law.",
    chapter: "Ch. II",
    href: section("11"),
  },
  { number: "14", title: "Free consent", summary: "Consent is free when it is not caused by coercion, undue influence, fraud, misrepresentation or mistake.", chapter: "Ch. II", href: section("14") },
  {
    number: "23",
    title: "Lawful consideration and object",
    summary:
      "The consideration or object is unlawful if the law forbids it, it defeats the law, it is fraudulent, it injures a person, or the court regards it as immoral or opposed to public policy.",
    chapter: "Ch. II",
    href: section("23"),
  },
  {
    number: "73",
    title: "Compensation for breach of contract",
    summary: "The party who suffers from a breach can claim compensation for the loss that arose in the usual course, or that the parties knew was likely when they made the contract.",
    chapter: "Ch. VI",
    href: section("73"),
  },
  {
    number: "126",
    title: "Contract of guarantee",
    summary: "A guarantee is a contract to perform the promise, or discharge the liability, of a third person if that person defaults. The person who gives it is the surety.",
    chapter: "Ch. VIII",
    href: section("126"),
  },
  {
    number: "182",
    title: "Agent and principal",
    summary: "An agent is employed to do an act for another person, or to represent that person in dealings with third persons. That other person is the principal.",
    chapter: "Ch. X",
    href: section("182"),
  },
];

const KEY = {
  eyebrow: "Key sections",
  title: "The sections people open in the Contract Act",
  description: "Each section has its own page with the wording and a plain summary. The Act does not set a criminal punishment for breaking a contract.",
  sections: KEY_SECTIONS,
  linkLabel: "Read the section",
  askCard: {
    title: "Looking for another section?",
    body: "Describe the agreement in plain words. The answer names the section of the Contract Act that covers it, and you read it yourself.",
    link: { label: "Ask a question", href: ASK_HREF },
  },
};

const sectionLinks = (...numbers: string[]): SiteLink[] => numbers.map((number) => ({ label: number, href: section(number) }));

const CHAPTERS: ActChapter[] = [
  { number: "P", title: "Preliminary", range: "Sections 1 to 2" },
  { number: "I", title: "Communication, acceptance and revocation of proposals", range: "Sections 3 to 9" },
  { number: "II", title: "Contracts, voidable contracts and void agreements", range: "Sections 10 to 30-C", keySections: sectionLinks("10", "11", "14", "23") },
  { number: "III", title: "Contingent contracts", range: "Sections 31 to 36" },
  { number: "IV", title: "Performance of contracts", range: "Sections 37 to 67" },
  { number: "V", title: "Relations resembling those created by contract", range: "Sections 68 to 72" },
  { number: "VI", title: "Consequences of breach of contract", range: "Sections 73 to 75", keySections: sectionLinks("73") },
  { number: "VIII", title: "Indemnity and guarantee", range: "Sections 124 to 147", keySections: sectionLinks("126") },
  { number: "IX", title: "Bailment", range: "Sections 148 to 181" },
  { number: "X", title: "Agency", range: "Sections 182 to 238", keySections: sectionLinks("182") },
];

const CHAPTERS_BLOCK = {
  eyebrow: "Chapters",
  title: "Chapters of the Contract Act still in force",
  description: "Chapter VII, on the sale of goods, was repealed by the Sale of Goods Act, 1930. Chapter XI, on partnership, was repealed by the Partnership Act, 1932.",
  chapters: CHAPTERS,
  footnote: ["How a civil suit to enforce a contract is filed and heard is in a different law: the ", { text: "Code of Civil Procedure", href: SITE_HREFS.cpc }, "."],
};

const Z_FOLD = {
  eyebrow: "About the Contract Act",
  title: "How the Contract Act, 1872 works",
  description: "What the Act covers, how a section is written, and which later laws took two of its chapters.",
  footerLink: { label: "Browse all Acts", href: SITE_HREFS.acts } satisfies SiteLink,
};

const ROWS: SiteZFoldRow[] = [
  {
    id: "covers",
    title: "What the Contract Act covers",
    paragraphs: [
      [
        "The Act starts with the making of a contract: a proposal, an acceptance, and the rules for when that acceptance is complete. Chapter II then says which agreements are contracts, who can contract, and which agreements are void.",
      ],
      ["Later chapters cover contingent contracts, performance, the compensation for a breach, indemnity and guarantee, bailment and pledge, and agency."],
    ],
    points: [["Proposal and acceptance are in Chapter I."], ["Section 10 is the test of a contract."], ["Breach and compensation are in Chapter VI."]],
    image: { src: "/home/library-dict.webp", alt: "An open book with a green highlighter resting on a marked line" },
    icon: "book",
    label: "Act IX of 1872",
  },
  {
    id: "reading",
    title: "How a section of the Contract Act is written",
    paragraphs: [
      [
        "Many sections define a word and then give illustrations. An illustration is a short example written into the Act. Section 31 defines a contingent contract and illustrates it with a contract to pay money if a house burns.",
      ],
      ["Read the illustration with the section. It shows the kind of case the section has in mind. It does not replace the wording."],
    ],
    points: [["Definitions come with illustrations."], ["Illustrations are part of the Act."], ["The wording decides the case, not the example alone."]],
    image: { src: "/home/features-drafting.webp", alt: "A laptop, a signed document, a rubber stamp and green sticky notes on a desk" },
    icon: "scroll",
    label: "Section 31",
  },
  {
    id: "other-laws",
    title: "Sale of goods and partnership left this Act",
    paragraphs: [
      ["Two original chapters are no longer in the Contract Act. The sale of goods is in the Sale of Goods Act, 1930. Partnership is in the Partnership Act, 1932."],
      [
        "A contract to sell goods, or a dispute between partners, starts in those later Acts. The Contract Act still applies to the questions those Acts do not cover, such as whether the parties were competent and whether consent was free.",
      ],
    ],
    points: [["Sale of goods: the 1930 Act."], ["Partnership: the 1932 Act."], ["Consent and capacity stay in the Contract Act."]],
    image: { src: "/home/features-library.webp", alt: "A woman in a library reading on a tablet, law books on the shelves behind her" },
    icon: "file",
  },
  {
    id: "suit",
    title: "A broken contract is usually a civil suit",
    paragraphs: [
      [
        "The Contract Act says what the other party can claim. It does not set the court procedure. A suit for the price, for compensation, or for a specific promise is filed under the ",
        { text: "Code of Civil Procedure", href: SITE_HREFS.cpc },
        ".",
      ],
      [
        "If the facts are also a criminal offence, such as cheating, that is a different question and it sits in the ",
        { text: "Pakistan Penal Code", href: SITE_HREFS.ppc },
        ". Breaking a contract, by itself, is not that offence.",
      ],
    ],
    points: [["Compensation is claimed in a civil suit."], ["The CPC sets the procedure."], ["Cheating is a PPC question, not section 73."]],
    image: { src: "/home/cta-court.webp", alt: "Lawyers walking up the marble steps of a high court in the morning" },
    icon: "scale",
    link: { label: "Read the CPC", href: SITE_HREFS.cpc },
  },
];

const HOW = {
  eyebrow: "How to use this page",
  title: "Find and read a section of the Contract Act",
  description: "Start from a section number if you have one. If you do not, describe the agreement and ask.",
};

const STEPS: SiteStep[] = [
  {
    title: "Find the section",
    body: "Open a section from the list above, or ask which section covers the agreement.",
    image: { src: "/home/how-ask.webp", alt: "An illustrated phone with an empty chat box and a green question mark" },
  },
  {
    title: "Read the wording",
    body: "Read the definition and the illustrations, then the plain summary.",
    image: { src: "/home/how-answer.webp", alt: "An illustrated answer card tagged with a section symbol beside an open law book" },
  },
  {
    title: "Talk to a lawyer",
    body: "If it is about your own agreement, take the section number to a lawyer.",
    image: { src: "/home/how-next.webp", alt: "An illustrated open book beside a lawyer meeting a client" },
  },
];

const USE = {
  eyebrow: "Who reads the Contract Act",
  title: "Businesses, lawyers, students and people who signed something",
  description: "Most people open the Act to check one section before they sign, or after the other side stops performing.",
  linkLabel: "See how",
};

const USE_ITEMS: SiteUseCase[] = [
  {
    title: "Businesses",
    body: "Check section 10 and section 73 before treating a broken deal as a claim for compensation.",
    href: SITE_HREFS.forBusinesses,
    image: { src: "/home/use-business.webp", alt: "A business owner reading a contract in her office" },
  },
  {
    title: "Lawyers",
    body: "Check the exact wording on consent, guarantee or agency before a hearing.",
    href: SITE_HREFS.forLawyers,
    image: { src: "/home/use-lawyers.webp", alt: "An advocate reviewing files on a laptop in a court bar room" },
  },
  {
    title: "Law students",
    body: "Read a chapter for class, then ask for a plain summary of one section.",
    href: SITE_HREFS.forLawStudents,
    image: { src: "/home/use-students.webp", alt: "Two law students studying together with law books and a laptop" },
  },
  {
    title: "People who signed an agreement",
    body: "See whether the agreement meets section 10, and what section 73 says about a breach.",
    href: SITE_HREFS.forIndividuals,
    image: { src: "/home/use-individuals.webp", alt: "A father and his daughter going through papers at home" },
  },
];

const CTA = {
  title: "Not sure which section of the Contract Act applies?",
  body: "Describe the agreement in plain words. The answer names the section, and reading it is free.",
  primary: { label: "Ask a legal question", href: ASK_HREF } satisfies SiteLink,
  secondary: { label: "Find a lawyer", href: SITE_HREFS.lawyers } satisfies SiteLink,
  image: { src: "/home/features-lawyers.webp", alt: "An advocate in a black coat talking with a client across a desk" },
};

const PRICING = { eyebrow: "Pricing", title: "Reading the Contract Act is free", description: "You only use credits when the AI writes an answer, a summary or a draft for you." };

const FAQ = { eyebrow: "FAQ", title: "Questions about the Contract Act", description: "What the Act is, which chapters were repealed, and what this page can and cannot tell you." };

const FAQ_ITEMS: SiteFaqItem[] = [
  {
    question: "What is the Contract Act, 1872?",
    answer: "It is Act IX of 1872. It says when an agreement is a contract in Pakistan, and it covers performance, breach, indemnity, guarantee, bailment and agency.",
  },
  { question: "When did the Contract Act come into force?", answer: "It was passed on 25 April 1872 and came into force on 1 September 1872. It extends to the whole of Pakistan." },
  {
    question: "Does every agreement become a contract?",
    answer: "No. Section 10 requires free consent, competent parties, a lawful consideration, a lawful object, and an agreement the Act has not declared void.",
  },
  {
    question: "Is breaking a contract a crime under this Act?",
    answer: "No. The Act gives the other party a civil claim, usually for compensation under section 73. A criminal charge such as cheating is a question under the Pakistan Penal Code.",
  },
  {
    question: "Where is the law on sale of goods?",
    answer: "Not in this Act. Chapter VII was repealed. The sale of goods is in the Sale of Goods Act, 1930. Partnership is in the Partnership Act, 1932.",
  },
  { question: "Is it free to read the Contract Act here?", answer: "Yes. Reading any section is free. A credit is used only when the AI writes an answer or a summary for you." },
  { question: "Can this page say whether my agreement is binding?", answer: "No. It shows what a section says. Whether that section applies depends on your facts, which a lawyer can advise on." },
];

const BLOG = { title: "Guides that sit next to the Contract Act", description: "Agreements, authority to sign, and a suit to recover money." };

const POSTS: SiteBlogPost[] = [
  {
    href: "/blogs/agreement-to-sell-vs-sale-deed",
    topic: "Property",
    title: "Agreement to sell vs sale deed",
    excerpt: "What an agreement to sell promises, and how it differs from the deed that transfers the property.",
    image: { src: "/home/features-ask.webp", alt: "An illustrated phone with a question, a green reply, a law book and a small set of scales" },
  },
  {
    href: "/blogs/general-vs-special-power-of-attorney",
    topic: "Authority",
    title: "General vs special power of attorney",
    excerpt: "The difference between a general authority and a power limited to one act.",
    image: { src: "/home/features-summarizer.webp", alt: "A stack of judgment pages turning into a one-page summary card" },
  },
  {
    href: "/blogs/suit-for-recovery-of-money",
    topic: "Civil suits",
    title: "Suit for recovery of money",
    excerpt: "The civil suit people file when money promised under an agreement is not paid.",
    image: { src: "/home/blog-gratuity.webp", alt: "A factory worker shaking hands with a woman who is handing him an envelope" },
  },
];

const EXPLORE: SiteExploreLink[] = [
  {
    title: "Code of Civil Procedure",
    body: "How a suit to enforce a contract is filed, heard and executed.",
    href: SITE_HREFS.cpc,
    image: { src: "/home/library-guides.webp", alt: "An illustrated path of steps leading to a courthouse" },
  },
  {
    title: "Companies Act, 2017",
    body: "How a company is incorporated, and how it contracts.",
    href: SITE_HREFS.companiesAct,
    image: { src: "/home/library-templates.webp", alt: "Illustrated letters and a certificate held with green paper clips" },
  },
  {
    title: "Pakistan Penal Code",
    body: "The criminal offences, including cheating, which are separate from a breach of contract.",
    href: SITE_HREFS.ppc,
    image: { src: "/home/blog-fir.webp", alt: "A police station desk at night with a register open and an application being handed over" },
  },
  {
    title: "Constitution of Pakistan",
    body: "The 1973 Constitution, including the right to be dealt with in accordance with law.",
    href: SITE_HREFS.constitution,
    image: { src: "/features/legal-ai-chat/hero.webp", alt: "A woman reading a green chat reply on her phone, beside a law book with a green ribbon" },
  },
];

export const CONTRACT_ACT = {
  slug: "contract-act-1872",
  path: ACT,
  title: "Contract Act, 1872: sections and chapters",
  description: "The Contract Act, 1872 says when an agreement is a contract in Pakistan. Read the sections on consent, breach, guarantee and agency. Free to read.",
  analyticsSection: "act_contract_cta",
  legislation: { name: "Contract Act, 1872", alternateName: "Contract Act", identifier: "Act IX of 1872", datePassed: "1872-04-25" },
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
