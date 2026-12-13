import type { ActChapter, ActKeySection, ActPageContent } from "../../_components/site-kit/act-page/act-page.types";
import type { SiteBlogPost, SiteExploreLink, SiteFaqItem, SiteLink, SiteStep, SiteUseCase, SiteZFoldRow } from "../../_components/site-kit/site-kit.types";
import { SITE_HREFS } from "../../_components/site-links/site-links.constants";

const ASK_HREF = "/chat";
const ACT = SITE_HREFS.incomeTaxOrdinance;
const section = (number: string) => `${ACT}/section-${number.toLowerCase()}`;

const HERO = {
  breadcrumbs: [
    { label: "Home", href: SITE_HREFS.home },
    { label: "Acts", href: SITE_HREFS.acts },
    { label: "Income Tax Ordinance", href: ACT },
  ] satisfies SiteLink[],
  badge: "Ordinance XLIX of 2001",
  title: "Income Tax Ordinance, 2001",
  lead: "The Income Tax Ordinance, 2001 is the law on income tax in Pakistan. It charges the tax, sets out the heads of income, and states how a return is filed and how tax is collected.",
  note: "Reading the Ordinance on QanoonMate is free. Rates change with the Finance Act. If you are not sure which section applies, ask in plain words.",
  primary: { label: "Find a section", href: "#chapters" },
  secondary: { label: "Ask which section applies", href: ASK_HREF },
  quickLinksLabel: "Most read sections",
  quickLinks: [
    { label: "4", href: section("4") },
    { label: "12", href: section("12") },
    { label: "114", href: section("114") },
    { label: "149", href: section("149") },
    { label: "153", href: section("153") },
    { label: "111", href: section("111") },
  ] satisfies SiteLink[],
  image: { src: "/home/features-summarizer.webp", alt: "A stack of judgment pages turning into a one-page summary card" },
  facts: [
    { label: "Ordinance", value: "XLIX of 2001" },
    { label: "Promulgated", value: "13 September 2001" },
    { label: "In force", value: "1 July 2002" },
    { label: "Applies to", value: "The whole of Pakistan" },
    { label: "Administered by", value: "The Federal Board of Revenue" },
    { label: "Rates", value: "In the Schedules, changed by the Finance Act" },
  ],
};

const KEY_SECTIONS: ActKeySection[] = [
  {
    number: "4",
    title: "Tax on taxable income",
    summary: "Subject to the Ordinance, income tax is imposed for each tax year, at the rate in the relevant Schedule, on every person who has taxable income for the year.",
    chapter: "Ch. II",
    href: section("4"),
  },
  {
    number: "12",
    title: "Salary",
    summary: "Section 12 is the head of income called salary. It says what amounts are salary for the purpose of the Ordinance.",
    chapter: "Ch. III",
    href: section("12"),
  },
  {
    number: "111",
    title: "Unexplained income or assets",
    summary: "Section 111 deals with an amount, or an asset, that a person cannot explain to the satisfaction of the Commissioner.",
    chapter: "Ch. VIII",
    href: section("111"),
  },
  { number: "114", title: "Return of income", summary: "Section 114 is the return of income. It says who furnishes a return and what the return covers.", chapter: "Ch. X", href: section("114") },
  {
    number: "137",
    title: "Due date for payment of tax",
    summary: "Section 137 states when the tax payable on an assessment, or under the other provisions it names, is due.",
    chapter: "Ch. X",
    href: section("137"),
  },
  {
    number: "149",
    title: "Salary withheld at source",
    summary: "Section 149 requires a person paying salary to deduct tax at the time of payment, at the rate in the Schedule.",
    chapter: "Ch. X",
    href: section("149"),
  },
  {
    number: "153",
    title: "Payments for goods, services and contracts",
    summary: "Section 153 requires tax to be deducted from payments for the sale of goods, for services, and for the execution of a contract.",
    chapter: "Ch. X",
    href: section("153"),
  },
];

const KEY = {
  eyebrow: "Key sections",
  title: "The Income Tax Ordinance sections people open",
  description:
    "Each section has its own page with the wording and a plain summary. The rate of tax is in the Schedules and is changed by the Finance Act, so read the current Schedule with the section.",
  sections: KEY_SECTIONS,
  linkLabel: "Read the section",
  askCard: {
    title: "Looking for another section?",
    body: "Describe the income or the notice in plain words. The answer names the section, and you read it yourself.",
    link: { label: "Ask a question", href: ASK_HREF },
  },
};

const CHAPTERS: ActChapter[] = [
  { number: "I", title: "Preliminary", range: "Sections 1 to 3" },
  { number: "II", title: "Charge of tax", range: "Sections 4 to 8", keySections: [{ label: "4", href: section("4") }] },
  { number: "III", title: "Tax on taxable income", range: "Sections 9 to 65-H", keySections: [{ label: "12", href: section("12") }] },
  { number: "IV", title: "Common rules", range: "Sections 66 to 79" },
  { number: "V", title: "Provisions governing persons", range: "Sections 80 to 98-C" },
  { number: "VI", title: "Special industries", range: "Sections 99 to 100-F" },
  { number: "VII", title: "International and geographical source of income", range: "Sections 101 to 107" },
  { number: "VIII", title: "Anti-avoidance", range: "Sections 108 to 112", keySections: [{ label: "111", href: section("111") }] },
  { number: "IX", title: "Minimum tax", range: "Sections 113 to 113-C" },
  {
    number: "X",
    title: "Procedure",
    range: "Sections 114 to 206",
    keySections: [
      { label: "114", href: section("114") },
      { label: "137", href: section("137") },
      { label: "149", href: section("149") },
      { label: "153", href: section("153") },
    ],
  },
  { number: "XI", title: "Administration", range: "Sections 207 to 230-K" },
  { number: "XII", title: "Transitional advance tax provisions", range: "Sections 231-A to 236-Z" },
  { number: "XIII", title: "Miscellaneous", range: "From section 237" },
];

const CHAPTERS_BLOCK = {
  eyebrow: "Chapters",
  title: "Every chapter of the Income Tax Ordinance",
  description:
    "Chapter III divides income into heads, including salary, property, business, capital gains and other sources. Chapter X is the procedure, including the return and the deductions from salary and from payments. Chapter XII is the later advance-tax sections, from 231-A.",
  chapters: CHAPTERS,
  footnote: ["A company that pays or collects this tax is itself governed by the ", { text: "Companies Act, 2017", href: SITE_HREFS.companiesAct }, "."],
};

const Z_FOLD = {
  eyebrow: "About the Ordinance",
  title: "How the Income Tax Ordinance, 2001 works",
  description: "What the Ordinance charges, where a return sits, and why the rate is not written into section 4.",
  footerLink: { label: "Browse all Acts", href: SITE_HREFS.acts } satisfies SiteLink,
};

const ROWS: SiteZFoldRow[] = [
  {
    id: "charge",
    title: "Section 4 charges the tax",
    paragraphs: [
      ["Section 4 imposes income tax for each tax year on every person who has taxable income. The rate is the rate in the relevant Schedule, not a figure written into section 4 itself."],
      ["The Schedules are amended by the Finance Act. A percentage you remember from last year may no longer be the rate. Read the current Schedule with the section."],
    ],
    points: [["Section 4 imposes the tax."], ["The rate is in the Schedule."], ["The Finance Act changes the rate."]],
    image: { src: "/home/library-dict.webp", alt: "An open book with a green highlighter resting on a marked line" },
    icon: "calculator",
    label: "Ordinance XLIX of 2001",
  },
  {
    id: "heads",
    title: "Income is split into heads",
    paragraphs: [
      ["Chapter III computes taxable income under heads. Section 12 is salary. Other heads cover income from property, income from business, capital gains and income from other sources."],
      ["Deductions, and the amounts that are not allowed as deductions, are in the same chapter. The head decides which rules apply to that income."],
    ],
    points: [["Section 12 is salary."], ["Business income is its own head."], ["Deductions follow the head."]],
    image: { src: "/home/features-drafting.webp", alt: "A laptop, a signed document, a rubber stamp and green sticky notes on a desk" },
    icon: "book",
    label: "Chapter III",
  },
  {
    id: "return",
    title: "The return is section 114",
    paragraphs: [
      ["Section 114 is the return of income. Chapter X then covers assessment, amendment of an assessment under section 122, and the due date for payment under section 137."],
      ["Filing a return on the FBR system is an administrative step. The duty to file, and what the return contains, is section 114."],
    ],
    points: [["Section 114: the return."], ["Section 122: amendment of an assessment."], ["Section 137: when the tax is due."]],
    image: { src: "/home/library-templates.webp", alt: "Illustrated letters and a certificate held with green paper clips" },
    icon: "file",
    link: { label: "Read section 114", href: section("114") },
  },
  {
    id: "withholding",
    title: "Tax deducted before the return",
    paragraphs: [
      [
        "Tax is also deducted before the annual return. Section 149 is the deduction from salary. Section 153 is the deduction from payments for goods, for services, and for the execution of a contract. Both sit in the procedure chapter.",
      ],
      ["Section 111 is a different question. It concerns income or assets a person cannot explain. It is in the anti-avoidance chapter, not in the withholding chapter."],
    ],
    points: [["Section 149: salary."], ["Section 153: goods, services and contracts."], ["Section 111: unexplained income or assets."]],
    image: { src: "/home/features-library.webp", alt: "A woman in a library reading on a tablet, law books on the shelves behind her" },
    icon: "scroll",
    label: "Sections 149 and 153",
  },
];

const HOW = {
  eyebrow: "How to use this page",
  title: "Find and read a section of the Ordinance",
  description: "Start from the section number on the notice or the return. If you do not have a number, describe the income and ask.",
};

const STEPS: SiteStep[] = [
  {
    title: "Find the section",
    body: "Open a section from the list above, or ask which section covers the income or the notice.",
    image: { src: "/home/how-ask.webp", alt: "An illustrated phone with an empty chat box and a green question mark" },
  },
  {
    title: "Read the wording",
    body: "Read the section and the Schedule it points to. The rate is in the Schedule.",
    image: { src: "/home/how-answer.webp", alt: "An illustrated answer card tagged with a section symbol beside an open law book" },
  },
  {
    title: "Talk to a lawyer",
    body: "If the notice is about your own return, take the section number to a lawyer or a tax adviser.",
    image: { src: "/home/how-next.webp", alt: "An illustrated open book beside a lawyer meeting a client" },
  },
];

const USE = {
  eyebrow: "Who reads the Ordinance",
  title: "Salary earners, businesses, students and advisers",
  description: "Most people open the Ordinance to check one section: salary, a return, or a deduction from a payment.",
  linkLabel: "See how",
};

const USE_ITEMS: SiteUseCase[] = [
  {
    title: "Salary earners",
    body: "Read section 12 on what salary includes, and section 149 on the tax deducted from it.",
    href: SITE_HREFS.forIndividuals,
    image: { src: "/home/use-individuals.webp", alt: "A father and his daughter going through papers at home" },
  },
  {
    title: "Businesses",
    body: "Read section 153 before paying a supplier, and section 114 on the return.",
    href: SITE_HREFS.forBusinesses,
    image: { src: "/home/use-business.webp", alt: "A business owner reading a contract in her office" },
  },
  {
    title: "Lawyers and advisers",
    body: "Check the exact wording of section 111 or section 122 before answering a notice.",
    href: SITE_HREFS.forLawyers,
    image: { src: "/home/use-lawyers.webp", alt: "An advocate reviewing files on a laptop in a court bar room" },
  },
  {
    title: "Law students",
    body: "Read one chapter for class, then ask for a plain summary of a section.",
    href: SITE_HREFS.forLawStudents,
    image: { src: "/home/use-students.webp", alt: "Two law students studying together with law books and a laptop" },
  },
];

const CTA = {
  title: "Not sure which tax section applies?",
  body: "Describe the income or the notice in plain words. The answer names the section, and reading it is free.",
  primary: { label: "Ask a legal question", href: ASK_HREF } satisfies SiteLink,
  secondary: { label: "Find a lawyer", href: SITE_HREFS.lawyers } satisfies SiteLink,
  image: { src: "/home/features-ask.webp", alt: "An illustrated phone with a question, a green reply, a law book and a small set of scales" },
};

const PRICING = { eyebrow: "Pricing", title: "Reading the Ordinance is free", description: "You only use credits when the AI writes an answer, a summary or a draft for you." };

const FAQ = { eyebrow: "FAQ", title: "Questions about the Income Tax Ordinance", description: "When it came into force, where the rates sit, and what this page can and cannot tell you." };

const FAQ_ITEMS: SiteFaqItem[] = [
  {
    question: "What is the Income Tax Ordinance, 2001?",
    answer: "It is Ordinance XLIX of 2001, the law that imposes income tax in Pakistan. It was promulgated on 13 September 2001 and came into force on 1 July 2002.",
  },
  { question: "Where is the tax rate?", answer: "In the Schedules, not in the charging section. Section 4 imposes the tax at the rate in the relevant Schedule. The Finance Act changes those rates." },
  { question: "Which section is the income tax return?", answer: "Section 114. It says who furnishes a return of income and what the return covers." },
  {
    question: "Which section is tax deducted from salary?",
    answer: "Section 149. Section 12 is the head of income called salary. Section 153 is the deduction from payments for goods, services and contracts.",
  },
  { question: "What is section 111?", answer: "It deals with unexplained income or assets. It is in the anti-avoidance chapter." },
  { question: "Is it free to read the Ordinance here?", answer: "Yes. Reading a section is free. A credit is used only when the AI writes an answer or a summary for you." },
  {
    question: "Can this page work out the tax I owe?",
    answer: "No. It shows what a section says. The amount depends on the current Schedule and on your figures, which a tax adviser can work through.",
  },
];

const BLOG = { title: "Guides on income tax", description: "Filing a return, filer status, and tax deducted from a payment." };

const POSTS: SiteBlogPost[] = [
  {
    href: "/blogs/how-to-file-income-tax-return",
    topic: "Returns",
    title: "How to file an income tax return on IRIS",
    excerpt: "The practical steps of a return, next to section 114 of the Ordinance.",
    image: { src: "/home/blog-gratuity.webp", alt: "A factory worker shaking hands with a woman who is handing him an envelope" },
  },
  {
    href: "/blogs/filer-vs-non-filer",
    topic: "Filer status",
    title: "Filer vs non-filer in Pakistan",
    excerpt: "What the two statuses mean, and why the Ordinance still has to be read with the current rates.",
    image: { src: "/home/library-guides.webp", alt: "An illustrated path of steps leading to a courthouse" },
  },
  {
    href: "/blogs/withholding-tax",
    topic: "Withholding",
    title: "Withholding tax in Pakistan",
    excerpt: "Tax deducted from a payment before the annual return, including salary and contracts.",
    image: { src: "/home/library-acts.webp", alt: "White shelves of green statute volumes beside an open book with a green ribbon" },
  },
];

const EXPLORE: SiteExploreLink[] = [
  {
    title: "Companies Act, 2017",
    body: "The law on companies, including the company that deducts or pays this tax.",
    href: SITE_HREFS.companiesAct,
    image: { src: "/features/legal-ai-chat/hero.webp", alt: "A woman reading a green chat reply on her phone, beside a law book with a green ribbon" },
  },
  {
    title: "Constitution of Pakistan",
    body: "The Constitution under which Parliament imposes this tax.",
    href: SITE_HREFS.constitution,
    image: { src: "/home/features-lawyers.webp", alt: "An advocate in a black coat talking with a client across a desk" },
  },
  {
    title: "Code of Civil Procedure",
    body: "How a civil suit is filed, if a tax dispute reaches a civil court.",
    href: SITE_HREFS.cpc,
    image: { src: "/home/cta-court.webp", alt: "Lawyers walking up the marble steps of a high court in the morning" },
  },
  {
    title: "Contract Act, 1872",
    body: "When a payment under a contract is also a contract-law question.",
    href: SITE_HREFS.contractAct,
    image: { src: "/home/blog-fir.webp", alt: "A police station desk at night with a register open and an application being handed over" },
  },
];

export const INCOME_TAX_ORDINANCE = {
  slug: "income-tax-ordinance-2001",
  path: ACT,
  title: "Income Tax Ordinance, 2001",
  description: "The Income Tax Ordinance, 2001 is the law on income tax in Pakistan. Read the charge of tax, returns and withholding. Free to read.",
  analyticsSection: "act_ito_cta",
  legislation: { name: "Income Tax Ordinance, 2001", alternateName: "Income Tax Ordinance", identifier: "Ordinance XLIX of 2001", datePassed: "2001-09-13" },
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
