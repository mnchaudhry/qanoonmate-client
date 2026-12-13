import type { ActChapter, ActKeySection, ActPageContent } from "../../_components/site-kit/act-page/act-page.types";
import type { SiteBlogPost, SiteExploreLink, SiteFaqItem, SiteLink, SiteStep, SiteUseCase, SiteZFoldRow } from "../../_components/site-kit/site-kit.types";
import { SITE_HREFS } from "../../_components/site-links/site-links.constants";

const ASK_HREF = "/chat";
const ACT = SITE_HREFS.constitution;
const article = (number: string) => `${ACT}/article-${number.toLowerCase()}`;

const HERO = {
  breadcrumbs: [
    { label: "Home", href: SITE_HREFS.home },
    { label: "Acts", href: SITE_HREFS.acts },
    { label: "Constitution of Pakistan", href: ACT },
  ] satisfies SiteLink[],
  badge: "12 April 1973",
  title: "Constitution of Pakistan",
  lead: "The Constitution of Pakistan, 1973 is the supreme law of Pakistan. It sets out the State, the fundamental rights, the legislature, the executive and the courts.",
  note: "Reading the Constitution on QanoonMate is free. If you are not sure which article covers your question, ask in plain words.",
  primary: { label: "Find an article", href: "#chapters" },
  secondary: { label: "Ask which article applies", href: ASK_HREF },
  quickLinksLabel: "Most read articles",
  quickLinks: [
    { label: "8", href: article("8") },
    { label: "9", href: article("9") },
    { label: "10-A", href: article("10a") },
    { label: "25", href: article("25") },
    { label: "184", href: article("184") },
    { label: "199", href: article("199") },
  ] satisfies SiteLink[],
  image: { src: "/features/legal-ai-chat/hero.webp", alt: "A woman reading a green chat reply on her phone, beside a law book with a green ribbon" },
  facts: [
    { label: "Passed", value: "10 April 1973" },
    { label: "Authenticated", value: "12 April 1973" },
    { label: "In force", value: "14 August 1973" },
    { label: "Parts", value: "I to XII" },
    { label: "Rights", value: "Articles 8 to 28" },
    { label: "Courts", value: "Part VII, including Articles 184 and 199" },
  ],
};

const KEY_SECTIONS: ActKeySection[] = [
  {
    number: "4",
    title: "Right to be dealt with in accordance with law",
    summary: "To enjoy the protection of law, and to be treated in accordance with law, is the inalienable right of every citizen.",
    chapter: "Part I",
    href: article("4"),
  },
  {
    number: "8",
    title: "Laws inconsistent with fundamental rights",
    summary: "A law, or a custom, that is inconsistent with the fundamental rights is void to the extent of that inconsistency.",
    chapter: "Part II",
    href: article("8"),
  },
  { number: "9", title: "Security of person", summary: "No person shall be deprived of life or liberty save in accordance with law.", chapter: "Part II", href: article("9") },
  {
    number: "10-A",
    title: "Right to a fair trial",
    summary: "For the determination of civil rights and obligations, or in a criminal charge, a person is entitled to a fair trial and due process.",
    chapter: "Part II",
    href: article("10a"),
  },
  { number: "25", title: "Equality of citizens", summary: "All citizens are equal before the law and are entitled to equal protection of the law.", chapter: "Part II", href: article("25") },
  {
    number: "184",
    title: "Original jurisdiction of the Supreme Court",
    summary: "Article 184 includes the Supreme Court's original jurisdiction where the question is of public importance and relates to the enforcement of fundamental rights.",
    chapter: "Part VII",
    href: article("184"),
  },
  {
    number: "199",
    title: "Jurisdiction of a High Court",
    summary: "Article 199 is the writ jurisdiction of a High Court, including an order directed to a person performing functions in connection with the affairs of the Federation or a Province.",
    chapter: "Part VII",
    href: article("199"),
  },
];

const KEY = {
  eyebrow: "Key articles",
  title: "The articles people open in the Constitution",
  description: "The Constitution is arranged in articles, not sections. Each article linked here has its own page with the wording and a plain summary.",
  sections: KEY_SECTIONS,
  linkLabel: "Read the article",
  askCard: {
    title: "Looking for another article?",
    body: "Describe the question in plain words. The answer names the article, and you read it yourself.",
    link: { label: "Ask a question", href: ASK_HREF },
  },
};

const CHAPTERS: ActChapter[] = [
  { number: "I", title: "Introductory", range: "Articles 1 to 6", keySections: [{ label: "4", href: article("4") }] },
  {
    number: "II",
    title: "Fundamental rights and principles of policy",
    range: "Articles 7 to 40",
    keySections: [
      { label: "8", href: article("8") },
      { label: "9", href: article("9") },
      { label: "25", href: article("25") },
    ],
  },
  { number: "III", title: "The Federation of Pakistan", range: "Articles 41 to 100" },
  { number: "IV", title: "Provinces", range: "Articles 101 to 140-A" },
  { number: "V", title: "Relations between the Federation and the Provinces", range: "Articles 141 to 159" },
  { number: "VI", title: "Finance, property, contracts and suits", range: "Articles 160 to 174" },
  {
    number: "VII",
    title: "The judicature",
    range: "Articles 175 to 212-B",
    keySections: [
      { label: "184", href: article("184") },
      { label: "199", href: article("199") },
    ],
  },
  { number: "VIII", title: "Elections", range: "Articles 213 to 226" },
  { number: "IX", title: "Islamic provisions", range: "Articles 227 to 231" },
  { number: "X", title: "Emergency provisions", range: "Articles 232 to 237" },
  { number: "XI", title: "Amendment of the Constitution", range: "Articles 238 to 239" },
  { number: "XII", title: "Miscellaneous", range: "Articles 240 to 280" },
];

const CHAPTERS_BLOCK = {
  eyebrow: "Parts",
  title: "The twelve parts of the Constitution",
  description: "Fundamental rights are Chapter 1 of Part II, Articles 8 to 28. The principles of policy follow them, in Articles 29 to 40. Later amendments inserted articles such as 10-A and 175-A.",
  chapters: CHAPTERS,
  footnote: [
    "A criminal case still moves under the ",
    { text: "Code of Criminal Procedure", href: SITE_HREFS.crpc },
    ", and the offence is named in the ",
    { text: "Pakistan Penal Code", href: SITE_HREFS.ppc },
    ".",
  ],
};

const Z_FOLD = {
  eyebrow: "About the Constitution",
  title: "How the Constitution of Pakistan is arranged",
  description: "What the 1973 Constitution covers, where the rights sit, and how an ordinary statute relates to it.",
  footerLink: { label: "Browse all Acts", href: SITE_HREFS.acts } satisfies SiteLink,
};

const ROWS: SiteZFoldRow[] = [
  {
    id: "covers",
    title: "What the Constitution covers",
    paragraphs: [
      [
        "The Constitution of Pakistan, 1973 names the territories, the religion of the State, and the duty of loyalty to the State. It then sets the fundamental rights, the President, Parliament, the Federal Government, the Provinces, the courts and the elections.",
      ],
      [
        "Article 4, in the introductory part, says that to enjoy the protection of law and to be treated in accordance with law is the right of every citizen. The named fundamental rights begin at Article 8.",
      ],
    ],
    points: [["Passed on 10 April 1973."], ["In force from 14 August 1973."], ["Rights are Articles 8 to 28."]],
    image: { src: "/home/library-acts.webp", alt: "White shelves of green statute volumes beside an open book with a green ribbon" },
    icon: "book",
    label: "Authenticated 12 April 1973",
  },
  {
    id: "rights",
    title: "Fundamental rights are Part II",
    paragraphs: [
      [
        "Article 8 says that a law inconsistent with the fundamental rights is void to the extent of the inconsistency. Article 9 is the security of person. Article 10-A is the right to a fair trial and due process. Article 25 is equality of citizens.",
      ],
      ["The principles of policy, from Article 29, are a different chapter. They are not enforced in the same way as the fundamental rights."],
    ],
    points: [["Article 8: inconsistent laws are void."], ["Article 9: life and liberty."], ["Article 25: equality before the law."]],
    image: { src: "/home/features-library.webp", alt: "A woman in a library reading on a tablet, law books on the shelves behind her" },
    icon: "scale",
    label: "Articles 8 to 28",
  },
  {
    id: "courts",
    title: "Articles 184 and 199 are the writs",
    paragraphs: [
      ["Part VII is the judicature. Article 184 includes the original jurisdiction of the Supreme Court on a question of public importance with reference to the enforcement of fundamental rights."],
      [
        "Article 199 is the jurisdiction of a High Court to make an order, including where a person is held in custody without lawful authority, or where a public function is being performed without lawful authority.",
      ],
    ],
    points: [["Article 184: the Supreme Court."], ["Article 199: a High Court."], ["Both sit in Part VII."]],
    image: { src: "/home/cta-court.webp", alt: "Lawyers walking up the marble steps of a high court in the morning" },
    icon: "scroll",
    link: { label: "Read Article 199", href: article("199") },
  },
  {
    id: "statutes",
    title: "Ordinary Acts sit under the Constitution",
    paragraphs: [
      [
        "The ",
        { text: "Pakistan Penal Code", href: SITE_HREFS.ppc },
        " and the ",
        { text: "Code of Criminal Procedure", href: SITE_HREFS.crpc },
        " are statutes. They apply so far as they are consistent with the Constitution. Article 8 is the test for a law that conflicts with a fundamental right.",
      ],
      [
        "The Constitution has been amended many times. The Eighteenth Amendment, in 2010, omitted the Concurrent Legislative List from the Fourth Schedule. Later amendments have changed other articles. Read the article itself for the current wording.",
      ],
    ],
    points: [["Article 8 tests a statute against the rights."], ["The Fourth Schedule holds the legislative lists."], ["The current wording is the amended article."]],
    image: { src: "/home/library-dict.webp", alt: "An open book with a green highlighter resting on a marked line" },
    icon: "file",
    link: { label: "Read the PPC", href: SITE_HREFS.ppc },
  },
];

const HOW = {
  eyebrow: "How to use this page",
  title: "Find and read an article",
  description: "Start from the article number if you have one. If you do not, describe the right or the institution and ask.",
};

const STEPS: SiteStep[] = [
  {
    title: "Find the article",
    body: "Open an article from the list above, or ask which article covers the question.",
    image: { src: "/home/how-ask.webp", alt: "An illustrated phone with an empty chat box and a green question mark" },
  },
  {
    title: "Read the wording",
    body: "Read the article, including any clause that limits it, then the plain summary.",
    image: { src: "/home/how-answer.webp", alt: "An illustrated answer card tagged with a section symbol beside an open law book" },
  },
  {
    title: "Talk to a lawyer",
    body: "If it is about your own case, take the article number to a lawyer.",
    image: { src: "/home/how-next.webp", alt: "An illustrated open book beside a lawyer meeting a client" },
  },
];

const USE = {
  eyebrow: "Who reads the Constitution",
  title: "Citizens, lawyers, students and journalists",
  description: "Most people open the Constitution to check one right, or the article a court is being asked to apply.",
  linkLabel: "See how",
};

const USE_ITEMS: SiteUseCase[] = [
  {
    title: "Citizens",
    body: "Read Article 9, Article 10-A or Article 25 when the question is a right the Constitution names.",
    href: SITE_HREFS.forIndividuals,
    image: { src: "/home/use-individuals.webp", alt: "A father and his daughter going through papers at home" },
  },
  {
    title: "Lawyers",
    body: "Check the exact clause of Article 199 or Article 184 before a writ petition.",
    href: SITE_HREFS.forLawyers,
    image: { src: "/home/use-lawyers.webp", alt: "An advocate reviewing files on a laptop in a court bar room" },
  },
  {
    title: "Law students",
    body: "Read one part for class, then ask for a plain summary of an article.",
    href: SITE_HREFS.forLawStudents,
    image: { src: "/home/use-students.webp", alt: "Two law students studying together with law books and a laptop" },
  },
  {
    title: "Businesses",
    body: "Read Article 18 on the freedom of trade, and Article 25 on equality before the law.",
    href: SITE_HREFS.forBusinesses,
    image: { src: "/home/use-business.webp", alt: "A business owner reading a contract in her office" },
  },
];

const CTA = {
  title: "Not sure which article applies?",
  body: "Describe the question in plain words. The answer names the article, and reading it is free.",
  primary: { label: "Ask a legal question", href: ASK_HREF } satisfies SiteLink,
  secondary: { label: "Find a lawyer", href: SITE_HREFS.lawyers } satisfies SiteLink,
  image: { src: "/home/features-ask.webp", alt: "An illustrated phone with a question, a green reply, a law book and a small set of scales" },
};

const PRICING = { eyebrow: "Pricing", title: "Reading the Constitution is free", description: "You only use credits when the AI writes an answer, a summary or a draft for you." };

const FAQ = { eyebrow: "FAQ", title: "Questions about the Constitution", description: "When it came into force, where the rights sit, and what this page can and cannot tell you." };

const FAQ_ITEMS: SiteFaqItem[] = [
  {
    question: "When did the Constitution of Pakistan come into force?",
    answer: "The National Assembly passed it on 10 April 1973. It was authenticated on 12 April 1973 and came into force on 14 August 1973.",
  },
  {
    question: "How many parts does the Constitution have?",
    answer: "Twelve. Part I is introductory. Part II holds the fundamental rights and the principles of policy. Part VII is the judicature. Part XI is the amendment of the Constitution.",
  },
  {
    question: "Where are the fundamental rights?",
    answer: "Articles 8 to 28, which are Chapter 1 of Part II. Article 8 says a law inconsistent with those rights is void to the extent of the inconsistency.",
  },
  {
    question: "What is Article 199?",
    answer: "It is the writ jurisdiction of a High Court. Article 184 includes the original jurisdiction of the Supreme Court on a question of public importance about fundamental rights.",
  },
  { question: "Does an ordinary Act override the Constitution?", answer: "No. A law that is inconsistent with the fundamental rights is void to the extent of that inconsistency, under Article 8." },
  { question: "Is it free to read the Constitution here?", answer: "Yes. Reading an article is free. A credit is used only when the AI writes an answer or a summary for you." },
  { question: "Can this page say whether my writ will succeed?", answer: "No. It shows what the article says. Whether a court will make an order depends on the facts, which a lawyer can advise on." },
];

const BLOG = { title: "Guides on the Constitution", description: "The fundamental rights, Article 199, and the Eighteenth Amendment." };

const POSTS: SiteBlogPost[] = [
  {
    href: "/blogs/fundamental-rights",
    topic: "Rights",
    title: "Fundamental rights in the Constitution",
    excerpt: "Where the fundamental rights sit, from Article 8 to Article 28.",
    image: { src: "/home/library-guides.webp", alt: "An illustrated path of steps leading to a courthouse" },
  },
  {
    href: "/blogs/article-199",
    topic: "Writs",
    title: "Article 199: writ petitions in the High Court",
    excerpt: "What Article 199 allows a High Court to order.",
    image: { src: "/home/features-lawyers.webp", alt: "An advocate in a black coat talking with a client across a desk" },
  },
  {
    href: "/blogs/18th-amendment",
    topic: "Amendments",
    title: "18th Amendment explained",
    excerpt: "What the Eighteenth Amendment changed, including the Concurrent Legislative List.",
    image: { src: "/home/features-summarizer.webp", alt: "A stack of judgment pages turning into a one-page summary card" },
  },
];

const EXPLORE: SiteExploreLink[] = [
  {
    title: "Pakistan Penal Code",
    body: "The criminal offences, which apply so far as they are consistent with the Constitution.",
    href: SITE_HREFS.ppc,
    image: { src: "/home/library-templates.webp", alt: "Illustrated letters and a certificate held with green paper clips" },
  },
  {
    title: "Code of Civil Procedure",
    body: "How a civil suit is filed and heard.",
    href: SITE_HREFS.cpc,
    image: { src: "/home/features-drafting.webp", alt: "A laptop, a signed document, a rubber stamp and green sticky notes on a desk" },
  },
  {
    title: "Code of Criminal Procedure",
    body: "How a criminal case moves, from the FIR to bail and trial.",
    href: SITE_HREFS.crpc,
    image: { src: "/home/blog-fir.webp", alt: "A police station desk at night with a register open and an application being handed over" },
  },
  {
    title: "Income Tax Ordinance, 2001",
    body: "The statute on income tax, which is an ordinary law under the Constitution.",
    href: SITE_HREFS.incomeTaxOrdinance,
    image: { src: "/home/blog-gratuity.webp", alt: "A factory worker shaking hands with a woman who is handing him an envelope" },
  },
];

export const CONSTITUTION_OF_PAKISTAN = {
  slug: "constitution-of-pakistan",
  path: ACT,
  title: "Constitution of Pakistan, 1973",
  description: "The Constitution of Pakistan, 1973 is the supreme law of Pakistan. Read the parts, the fundamental rights and the courts. Free to read.",
  analyticsSection: "act_constitution_cta",
  legislation: { name: "Constitution of the Islamic Republic of Pakistan", alternateName: "Constitution of Pakistan", identifier: "Constitution of 1973", datePassed: "1973-04-12" },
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
