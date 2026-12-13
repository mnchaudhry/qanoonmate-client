import type { ActChapter, ActKeySection, ActPageContent } from "../../_components/site-kit/act-page/act-page.types";
import type { SiteBlogPost, SiteExploreLink, SiteFaqItem, SiteLink, SiteStep, SiteUseCase, SiteZFoldRow } from "../../_components/site-kit/site-kit.types";
import { SITE_HREFS } from "../../_components/site-links/site-links.constants";

const ASK_HREF = "/chat";
const ACT = SITE_HREFS.companiesAct;
const section = (number: string) => `${ACT}/section-${number.toLowerCase()}`;

const HERO = {
  breadcrumbs: [
    { label: "Home", href: SITE_HREFS.home },
    { label: "Acts", href: SITE_HREFS.acts },
    { label: "Companies Act", href: ACT },
  ] satisfies SiteLink[],
  badge: "Act XIX of 2017",
  title: "Companies Act, 2017",
  lead: "The Companies Act, 2017 is the law that governs companies in Pakistan, from incorporation and the memorandum to management, charges and winding up.",
  note: "Reading the Companies Act on QanoonMate is free. If you are not sure which section covers the step you are on, ask in plain words.",
  primary: { label: "Find a section", href: "#chapters" },
  secondary: { label: "Ask which section applies", href: ASK_HREF },
  quickLinksLabel: "Most read sections",
  quickLinks: [
    { label: "9", href: section("9") },
    { label: "16", href: section("16") },
    { label: "17", href: section("17") },
    { label: "27", href: section("27") },
    { label: "100", href: section("100") },
    { label: "286", href: section("286") },
  ] satisfies SiteLink[],
  image: { src: "/home/features-drafting.webp", alt: "A laptop, a signed document, a rubber stamp and green sticky notes on a desk" },
  facts: [
    { label: "Act number", value: "XIX of 2017" },
    { label: "Assent", value: "30 May 2017" },
    { label: "In force", value: "30 May 2017, except section 456" },
    { label: "Applies to", value: "The whole of Pakistan" },
    { label: "Replaced", value: "The Companies Ordinance, 1984" },
    { label: "Regulator", value: "The Securities and Exchange Commission" },
  ],
};

const KEY_SECTIONS: ActKeySection[] = [
  {
    number: "9",
    title: "Associations of more than twenty persons",
    summary: "An association or partnership of more than twenty persons, formed to carry on a business for gain, has to be registered as a company.",
    chapter: "Part IV",
    href: section("9"),
  },
  {
    number: "16",
    title: "Registration and the certificate of incorporation",
    summary: "The promoters file the memorandum, and the articles where they are required, with the registrar. On registration the registrar issues a certificate of incorporation.",
    chapter: "Part IV",
    href: section("16"),
  },
  {
    number: "17",
    title: "Effect of the memorandum and articles",
    summary: "Once registered, the memorandum and the articles bind the company and its members as if each member had signed them.",
    chapter: "Part IV",
    href: section("17"),
  },
  {
    number: "27",
    title: "Memorandum of a company limited by shares",
    summary: "Section 27 says what the memorandum of a company limited by shares must state, including the name and the word Limited, or (Private) Limited.",
    chapter: "Part IV",
    href: section("27"),
  },
  {
    number: "100",
    title: "Registration of a mortgage or charge",
    summary: "A company that creates a mortgage or charge to which the section applies has to register it. Part VI is the part on mortgages and charges.",
    chapter: "Part VI",
    href: section("100"),
  },
  {
    number: "286",
    title: "Application where the affairs are oppressive",
    summary:
      "A member holding at least ten percent, or a creditor with an equivalent interest, may apply to the Court where the affairs of the company are being conducted in an unlawful or oppressive way.",
    chapter: "Part IX",
    href: section("286"),
  },
  {
    number: "434",
    title: "Foreign companies",
    summary: "Part XII applies to a company incorporated outside Pakistan that establishes a place of business in Pakistan. Section 434 is the opening section of that part.",
    chapter: "Part XII",
    href: section("434"),
  },
];

const KEY = {
  eyebrow: "Key sections",
  title: "The Companies Act sections people open",
  description: "Each section has its own page with the wording and a plain summary. The Securities and Exchange Commission of Pakistan administers the Act.",
  sections: KEY_SECTIONS,
  linkLabel: "Read the section",
  askCard: {
    title: "Looking for another section?",
    body: "Describe the company step in plain words. The answer names the section, and you read it yourself.",
    link: { label: "Ask a question", href: ASK_HREF },
  },
};

const CHAPTERS: ActChapter[] = [
  { number: "I", title: "Preliminary", range: "Sections 1 to 4" },
  { number: "II", title: "Jurisdiction of the Court", range: "Sections 5 to 6" },
  { number: "III", title: "Powers and functions of the Commission", range: "Sections 7 to 8" },
  {
    number: "IV",
    title: "Incorporation of companies and matters incidental thereto",
    range: "Sections 9 to 56",
    keySections: [
      { label: "16", href: section("16") },
      { label: "27", href: section("27") },
    ],
  },
  { number: "V", title: "Prospectus, allotment, issue and transfer of shares", range: "Sections 57 to 99" },
  { number: "VI", title: "Registration of mortgages and charges", range: "Sections 100 to 117", keySections: [{ label: "100", href: section("100") }] },
  { number: "VII", title: "Management and administration", range: "Sections 118 to 275" },
  { number: "VIII", title: "Mediation, arbitration, arrangements and reconstruction", range: "Sections 276 to 285" },
  { number: "IX", title: "Prevention of oppression and mismanagement", range: "Sections 286 to 292", keySections: [{ label: "286", href: section("286") }] },
  { number: "X", title: "Winding up", range: "Sections 293 to 426" },
  { number: "XI", title: "Winding up of unregistered companies", range: "Sections 427 to 433" },
  { number: "XII", title: "Companies established outside Pakistan", range: "Sections 434 to 450", keySections: [{ label: "434", href: section("434") }] },
  { number: "XIII", title: "General", range: "Sections 451 to 515" },
];

const CHAPTERS_BLOCK = {
  eyebrow: "Parts",
  title: "Every part of the Companies Act, 2017",
  description: "The Act runs from section 1 to section 515. Section 509 repealed the Companies Ordinance, 1984, except Part VIIIA of that Ordinance on non-banking finance companies.",
  chapters: CHAPTERS,
  footnote: [
    "A contract the company signs is still read under the ",
    { text: "Contract Act, 1872", href: SITE_HREFS.contractAct },
    ". Tax on the company's income is the ",
    { text: "Income Tax Ordinance, 2001", href: SITE_HREFS.incomeTaxOrdinance },
    ".",
  ],
};

const Z_FOLD = {
  eyebrow: "About the Companies Act",
  title: "How the Companies Act, 2017 works",
  description: "What incorporation requires, what the 1984 Ordinance left behind, and where a charge or a foreign company sits.",
  footerLink: { label: "Browse all Acts", href: SITE_HREFS.acts } satisfies SiteLink,
};

const ROWS: SiteZFoldRow[] = [
  {
    id: "incorporation",
    title: "Incorporation is Part IV",
    paragraphs: [
      [
        "Section 16 is the filing with the registrar: the memorandum, the articles where the Act requires them, and an address for correspondence. If the registrar is satisfied, he registers the memorandum and issues a certificate of incorporation.",
      ],
      [
        "The certificate states the name, the registration number, the date, and whether the company is private or public, and limited by shares or by guarantee. Section 16 says that certificate is conclusive evidence that the company is duly registered.",
      ],
    ],
    points: [["Section 16: the certificate of incorporation."], ["Section 17: the memorandum binds the members."], ["Section 27: the memorandum of a company limited by shares."]],
    image: { src: "/home/library-acts.webp", alt: "White shelves of green statute volumes beside an open book with a green ribbon" },
    icon: "file",
    label: "Act XIX of 2017",
  },
  {
    id: "ordinance",
    title: "It replaced the Companies Ordinance, 1984",
    paragraphs: [
      [
        "Section 509 repealed the Companies Ordinance, 1984 from the date this Act came into force. One part of the old Ordinance was saved: Part VIIIA, sections 282A to 282N, which continues to apply to non-banking finance companies.",
      ],
      ["The Act received the President's assent on 30 May 2017 and came into force at once, except section 456, which waits for a notification."],
    ],
    points: [["Assent on 30 May 2017."], ["In force at once, except section 456."], ["Part VIIIA of the 1984 Ordinance was saved."]],
    image: { src: "/home/features-library.webp", alt: "A woman in a library reading on a tablet, law books on the shelves behind her" },
    icon: "book",
    label: "Section 509",
  },
  {
    id: "charges",
    title: "Charges, oppression and foreign companies",
    paragraphs: [
      [
        "Part VI begins at section 100, which requires registration of a mortgage or charge the company creates. Part IX begins at section 286, the application to the Court where the affairs are conducted in an unlawful or oppressive manner.",
      ],
      ["Part XII begins at section 434. It applies to a company incorporated outside Pakistan that establishes a place of business here."],
    ],
    points: [["Section 100: register a charge."], ["Section 286: oppression and mismanagement."], ["Section 434: a foreign company."]],
    image: { src: "/home/library-templates.webp", alt: "Illustrated letters and a certificate held with green paper clips" },
    icon: "scroll",
    label: "Sections 100, 286 and 434",
  },
  {
    id: "other-laws",
    title: "A company still contracts and pays tax",
    paragraphs: [
      [
        "The Companies Act governs the company. A contract the company makes is also a question under the ",
        { text: "Contract Act, 1872", href: SITE_HREFS.contractAct },
        ". Income tax on the company is a question under the ",
        { text: "Income Tax Ordinance, 2001", href: SITE_HREFS.incomeTaxOrdinance },
        ".",
      ],
      ["The Commission under this Act is the Securities and Exchange Commission of Pakistan. Section 7 sets out its powers and functions."],
    ],
    points: [["Company law is this Act."], ["The contract is the Contract Act."], ["Income tax is the 2001 Ordinance."]],
    image: { src: "/home/features-lawyers.webp", alt: "An advocate in a black coat talking with a client across a desk" },
    icon: "scale",
    link: { label: "Read the Contract Act", href: SITE_HREFS.contractAct },
  },
];

const HOW = {
  eyebrow: "How to use this page",
  title: "Find and read a section of the Companies Act",
  description: "Start from the section number if the form or the notice names one. If you do not have a number, describe the step and ask.",
};

const STEPS: SiteStep[] = [
  {
    title: "Find the section",
    body: "Open a section from the list above, or ask which section covers this step.",
    image: { src: "/home/how-ask.webp", alt: "An illustrated phone with an empty chat box and a green question mark" },
  },
  {
    title: "Read the wording",
    body: "Read the section, then the plain summary. The form the registrar wants is made under the Act.",
    image: { src: "/home/how-answer.webp", alt: "An illustrated answer card tagged with a section symbol beside an open law book" },
  },
  {
    title: "Talk to a lawyer",
    body: "If it is about your own company, take the section number to a lawyer.",
    image: { src: "/home/how-next.webp", alt: "An illustrated open book beside a lawyer meeting a client" },
  },
];

const USE = {
  eyebrow: "Who reads the Companies Act",
  title: "Founders, directors, lawyers and students",
  description: "Most people open the Act to check incorporation, a charge, or what the memorandum must say.",
  linkLabel: "See how",
};

const USE_ITEMS: SiteUseCase[] = [
  {
    title: "Founders",
    body: "Read section 16 and section 27 before filing the memorandum.",
    href: SITE_HREFS.forBusinesses,
    image: { src: "/home/use-business.webp", alt: "A business owner reading a contract in her office" },
  },
  {
    title: "Directors and members",
    body: "Read section 17 on how the articles bind you, and section 286 if the affairs are being conducted oppressively.",
    href: SITE_HREFS.forIndividuals,
    image: { src: "/home/use-individuals.webp", alt: "A father and his daughter going through papers at home" },
  },
  {
    title: "Lawyers",
    body: "Check the exact wording of the section named in the notice before a filing or a hearing.",
    href: SITE_HREFS.forLawyers,
    image: { src: "/home/use-lawyers.webp", alt: "An advocate reviewing files on a laptop in a court bar room" },
  },
  {
    title: "Law students",
    body: "Read one part for class, then ask for a plain summary of a section.",
    href: SITE_HREFS.forLawStudents,
    image: { src: "/home/use-students.webp", alt: "Two law students studying together with law books and a laptop" },
  },
];

const CTA = {
  title: "Not sure which section of the Companies Act applies?",
  body: "Describe the step in plain words. The answer names the section, and reading it is free.",
  primary: { label: "Ask a legal question", href: ASK_HREF } satisfies SiteLink,
  secondary: { label: "Find a lawyer", href: SITE_HREFS.lawyers } satisfies SiteLink,
  image: { src: "/home/cta-court.webp", alt: "Lawyers walking up the marble steps of a high court in the morning" },
};

const PRICING = { eyebrow: "Pricing", title: "Reading the Companies Act is free", description: "You only use credits when the AI writes an answer, a summary or a draft for you." };

const FAQ = { eyebrow: "FAQ", title: "Questions about the Companies Act", description: "When it came into force, what it replaced, and what this page can and cannot tell you." };

const FAQ_ITEMS: SiteFaqItem[] = [
  {
    question: "What is the Companies Act, 2017?",
    answer: "It is Act XIX of 2017. It governs companies in Pakistan, from incorporation to winding up, and it is administered by the Securities and Exchange Commission of Pakistan.",
  },
  { question: "When did the Companies Act come into force?", answer: "It received assent on 30 May 2017 and came into force at once, except section 456, which starts on a date notified later." },
  {
    question: "Did it repeal the Companies Ordinance, 1984?",
    answer: "Yes. Section 509 repealed that Ordinance, except Part VIIIA, sections 282A to 282N, which continues for non-banking finance companies.",
  },
  {
    question: "Which section is the certificate of incorporation?",
    answer: "Section 16. The registrar issues it when the memorandum and the other documents are registered. Section 27 says what the memorandum of a company limited by shares must state.",
  },
  {
    question: "How many sections are in the Act?",
    answer: "The Act is numbered through section 515. Some sections were inserted later with a letter, so a lettered section can sit between two numbers.",
  },
  { question: "Is it free to read the Companies Act here?", answer: "Yes. Reading a section is free. A credit is used only when the AI writes an answer or a summary for you." },
  { question: "Can this page register my company?", answer: "No. It shows what the section says. The filing is made to the registrar. A lawyer can prepare it." },
];

const BLOG = { title: "Guides that sit next to company law", description: "A trademark, a sole proprietorship, and sales tax registration." };

const POSTS: SiteBlogPost[] = [
  {
    href: "/blogs/trademark-registration-in-pakistan",
    topic: "Names",
    title: "Trademark registration in Pakistan",
    excerpt: "How a trademark is registered. It is a different filing from incorporation under this Act.",
    image: { src: "/home/features-summarizer.webp", alt: "A stack of judgment pages turning into a one-page summary card" },
  },
  {
    href: "/blogs/sole-proprietorship-registration",
    topic: "Businesses",
    title: "Sole proprietorship registration",
    excerpt: "A sole proprietorship is not a company. This guide says what that registration is.",
    image: { src: "/home/blog-gratuity.webp", alt: "A factory worker shaking hands with a woman who is handing him an envelope" },
  },
  {
    href: "/blogs/sales-tax-registration",
    topic: "Tax",
    title: "Sales tax registration",
    excerpt: "Sales tax registration is a tax filing. Income tax on a company is the Income Tax Ordinance.",
    image: { src: "/home/library-guides.webp", alt: "An illustrated path of steps leading to a courthouse" },
  },
];

const EXPLORE: SiteExploreLink[] = [
  {
    title: "Contract Act, 1872",
    body: "When an agreement the company signs is a contract.",
    href: SITE_HREFS.contractAct,
    image: { src: "/home/library-dict.webp", alt: "An open book with a green highlighter resting on a marked line" },
  },
  {
    title: "Income Tax Ordinance, 2001",
    body: "The law on income tax, including tax on a company's income.",
    href: SITE_HREFS.incomeTaxOrdinance,
    image: { src: "/home/features-ask.webp", alt: "An illustrated phone with a question, a green reply, a law book and a small set of scales" },
  },
  {
    title: "Constitution of Pakistan",
    body: "The Constitution, including the freedom of trade and the legislative lists.",
    href: SITE_HREFS.constitution,
    image: { src: "/features/legal-ai-chat/hero.webp", alt: "A woman reading a green chat reply on her phone, beside a law book with a green ribbon" },
  },
  {
    title: "Code of Civil Procedure",
    body: "How a civil suit by or against a company is filed.",
    href: SITE_HREFS.cpc,
    image: { src: "/home/blog-fir.webp", alt: "A police station desk at night with a register open and an application being handed over" },
  },
];

export const COMPANIES_ACT = {
  slug: "companies-act-2017",
  path: ACT,
  title: "Companies Act, 2017",
  description: "The Companies Act, 2017 governs companies in Pakistan, from incorporation to winding up. Read the parts and the key sections. Free to read.",
  analyticsSection: "act_companies_cta",
  legislation: { name: "Companies Act, 2017", alternateName: "Companies Act", identifier: "Act XIX of 2017", datePassed: "2017-05-30" },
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
