import type { ActChapter, ActKeySection, ActPageContent } from "../../_components/site-kit/act-page/act-page.types";
import type { SiteBlogPost, SiteExploreLink, SiteFaqItem, SiteLink, SiteStep, SiteUseCase, SiteZFoldRow } from "../../_components/site-kit/site-kit.types";
import { SITE_HREFS } from "../../_components/site-links/site-links.constants";

const ASK_HREF = "/chat";
const ACT = SITE_HREFS.crpc;
const section = (number: string) => `${ACT}/section-${number.toLowerCase()}`;

const HERO = {
  breadcrumbs: [
    { label: "Home", href: SITE_HREFS.home },
    { label: "Acts", href: SITE_HREFS.acts },
    { label: "Code of Criminal Procedure", href: ACT },
  ] satisfies SiteLink[],
  badge: "Act V of 1898",
  title: "Code of Criminal Procedure (CrPC)",
  lead: "CrPC is the short name for the Code of Criminal Procedure, 1898, the law that sets out how a criminal case moves in Pakistan, from the first information to bail, trial and appeal.",
  note: "Reading the CrPC on QanoonMate is free. If you are not sure which section covers the step you are on, ask in plain words.",
  primary: { label: "Find a section", href: "#chapters" },
  secondary: { label: "Ask which section applies", href: ASK_HREF },
  quickLinksLabel: "Most read sections",
  quickLinks: [
    { label: "154", href: section("154") },
    { label: "144", href: section("144") },
    { label: "22-A", href: section("22a") },
    { label: "167", href: section("167") },
    { label: "173", href: section("173") },
    { label: "497", href: section("497") },
  ] satisfies SiteLink[],
  image: { src: "/home/cta-court.webp", alt: "Lawyers walking up the marble steps of a high court in the morning" },
  facts: [
    { label: "Act number", value: "V of 1898" },
    { label: "Passed", value: "22 March 1898" },
    { label: "In force", value: "1 July 1898" },
    { label: "Applies to", value: "The whole of Pakistan" },
    { label: "Role", value: "Procedure, from FIR to appeal" },
    { label: "Offences", value: "Named in the PPC, not here" },
  ],
};

const KEY_SECTIONS: ActKeySection[] = [
  {
    number: "154",
    title: "Information in cognizable cases",
    summary: "Information about a cognizable offence, given to the officer in charge of a police station, is entered in the book kept for that purpose. That entry is the first information report.",
    chapter: "Ch. XIV",
    href: section("154"),
  },
  {
    number: "22-A",
    title: "Powers of a justice of the peace",
    summary: "Section 22-A sets out the powers of a justice of the peace, including a direction when a person says the police did not register a cognizable case.",
    chapter: "Ch. II",
    href: section("22a"),
  },
  {
    number: "144",
    title: "Temporary order in an urgent case",
    summary: "A magistrate may pass a temporary order to prevent a nuisance or an apprehended danger. The order is the one people call section 144.",
    chapter: "Ch. XI",
    href: section("144"),
  },
  {
    number: "167",
    title: "Investigation not finished in 24 hours",
    summary: "If the investigation cannot be completed within twenty-four hours, the police produce the person before a magistrate, who may authorize further detention.",
    chapter: "Ch. XIV",
    href: section("167"),
  },
  {
    number: "173",
    title: "Report when the investigation is complete",
    summary: "When the investigation is finished, the officer sends a report to the magistrate. That report is the challan.",
    chapter: "Ch. XIV",
    href: section("173"),
  },
  {
    number: "497",
    title: "Bail in a non-bailable offence",
    summary: "Section 497 is the bail section for a non-bailable offence. The court decides whether to release the person, and the section sets out when bail is refused.",
    chapter: "Ch. XXXIX",
    href: section("497"),
  },
  {
    number: "491",
    title: "Direction of the nature of habeas corpus",
    summary: "A High Court may issue a direction of the nature of habeas corpus. The section sits in the chapter on those directions.",
    chapter: "Ch. XXXVII",
    href: section("491"),
  },
];

const KEY = {
  eyebrow: "Key sections",
  title: "The most read CrPC sections",
  description:
    "Each section has its own page with the wording and a plain summary. The CrPC sets the procedure. The punishment for an offence is in the Pakistan Penal Code, or in the special law that creates it.",
  sections: KEY_SECTIONS,
  linkLabel: "Read the section",
  askCard: {
    title: "Looking for another section?",
    body: "Describe the step in the case in plain words. The answer names the CrPC section that covers it, and you read it yourself.",
    link: { label: "Ask a question", href: ASK_HREF },
  },
};

const sectionLinks = (...numbers: string[]): SiteLink[] => numbers.map((number) => ({ label: number.replace("22a", "22-A"), href: section(number) }));

const CHAPTERS: ActChapter[] = [
  { number: "I", title: "Preliminary", range: "Sections 1 to 5" },
  { number: "II", title: "Constitution of criminal courts and offices", range: "Sections 6 to 27", keySections: sectionLinks("22a") },
  { number: "III", title: "Powers of courts", range: "Sections 28 to 41" },
  { number: "IV", title: "Aid and information to the magistrates, the police and persons making arrests", range: "Sections 42 to 45" },
  { number: "V", title: "Arrest, escape and retaking", range: "Sections 46 to 67" },
  { number: "VI", title: "Processes to compel appearance", range: "Sections 68 to 93" },
  { number: "VII", title: "Processes to compel the production of documents and other movable property", range: "Sections 94 to 105" },
  { number: "VIII", title: "Security for keeping the peace and for good behaviour", range: "Sections 106 to 126" },
  { number: "IX", title: "Unlawful assemblies and maintenance of public peace and security", range: "Sections 127 to 132" },
  { number: "X", title: "Public nuisances", range: "Sections 133 to 143" },
  { number: "XI", title: "Temporary orders in urgent cases of nuisance or apprehended danger", range: "Section 144", keySections: sectionLinks("144") },
  { number: "XII", title: "Disputes as to immovable property", range: "Sections 145 to 148" },
  { number: "XIII", title: "Preventive action of the police", range: "Sections 149 to 153" },
  { number: "XIV", title: "Information to the police and their powers to investigate", range: "Sections 154 to 176", keySections: sectionLinks("154", "167", "173") },
  { number: "XV", title: "Jurisdiction of the criminal courts in inquiries and trials", range: "Sections 177 to 199" },
  { number: "XVI", title: "Complaints to magistrates", range: "Sections 200 to 203" },
  { number: "XVII", title: "Commencement of proceedings before courts", range: "Sections 204 to 220" },
  { number: "XIX", title: "The charge", range: "Sections 221 to 240" },
  { number: "XX", title: "Trial of cases by magistrates", range: "Sections 241 to 259" },
  { number: "XXII", title: "Summary trials", range: "Sections 260 to 265" },
  { number: "XXII-A", title: "Trials before High Courts and Courts of Session", range: "Sections 265-A to 265-N" },
  { number: "XXIV", title: "General provisions as to inquiries and trials", range: "Sections 337 to 352" },
  { number: "XXV", title: "Mode of taking and recording evidence", range: "Sections 353 to 365" },
  { number: "XXVI", title: "The judgment", range: "Sections 366 to 373" },
  { number: "XXVII", title: "Submission of sentences for confirmation", range: "Sections 374 to 380" },
  { number: "XXVIII", title: "Execution", range: "Sections 381 to 400" },
  { number: "XXIX", title: "Suspensions, remissions and commutations of sentences", range: "Sections 401 to 402" },
  { number: "XXX", title: "Previous acquittals or convictions", range: "Section 403" },
  { number: "XXXI", title: "Appeals", range: "Sections 404 to 434" },
  { number: "XXXII", title: "Reference and revision", range: "Sections 435 to 463" },
  { number: "XXXIV", title: "Lunatics", range: "Sections 464 to 475" },
  { number: "XXXV", title: "Proceedings in certain offences affecting the administration of justice", range: "Sections 476 to 490" },
  { number: "XXXVII", title: "Directions of the nature of a habeas corpus", range: "Section 491", keySections: sectionLinks("491") },
  { number: "XXXVIII", title: "The public prosecutor", range: "Sections 492 to 495" },
  { number: "XXXIX", title: "Bail", range: "Sections 496 to 502", keySections: sectionLinks("497") },
  { number: "XL", title: "Commissions for the examination of witnesses", range: "Sections 503 to 508-A" },
  { number: "XLI", title: "Special rules of evidence", range: "Sections 509 to 512" },
  { number: "XLII", title: "Provisions as to bonds", range: "Sections 513 to 516" },
  { number: "XLIII", title: "Disposal of property", range: "Sections 516-A to 525" },
  { number: "XLIV", title: "Transfer of criminal cases", range: "Sections 526 to 528" },
  { number: "XLV", title: "Irregular proceedings", range: "Sections 529 to 538" },
  { number: "XLVI", title: "Miscellaneous", range: "From section 539" },
];

const CHAPTERS_BLOCK = {
  eyebrow: "Chapters",
  title: "Chapters of the CrPC",
  description: "The Code runs from Chapter I to Chapter XLVI. Some chapter numbers, including XVIII, XXI, XXIII, XXXIII and XXXVI, were omitted by later amendments.",
  chapters: CHAPTERS,
  footnote: ["The offence itself, and its punishment, is in a different law: the ", { text: "Pakistan Penal Code", href: SITE_HREFS.ppc }, "."],
};

const Z_FOLD = {
  eyebrow: "About the CrPC",
  title: "How the Code of Criminal Procedure works",
  description: "What the Code covers, how it fits with the PPC, and where bail and the FIR sit.",
  footerLink: { label: "Browse all Acts", href: SITE_HREFS.acts } satisfies SiteLink,
};

const ROWS: SiteZFoldRow[] = [
  {
    id: "covers",
    title: "What the CrPC covers",
    paragraphs: [
      ["The CrPC is the procedure for a criminal case. It covers the police station, arrest, investigation, the charge, the trial, judgment, appeal, revision and bail."],
      ["It does not define theft, cheating or hurt. Those offences, and the maximum punishment for each, are in the ", { text: "Pakistan Penal Code", href: SITE_HREFS.ppc }, "."],
    ],
    points: [["Procedure, from the FIR to the appeal."], ["The offence is named in the PPC."], ["Special laws can set a different procedure."]],
    image: { src: "/home/library-acts.webp", alt: "White shelves of green statute volumes beside an open book with a green ribbon" },
    icon: "book",
    label: "Act V of 1898",
  },
  {
    id: "fir",
    title: "The FIR, remand and the challan",
    paragraphs: [
      [
        "Section 154 is the first information report: information about a cognizable offence recorded at the police station. Section 167 is the next step when the investigation is not finished within twenty-four hours and the person is produced before a magistrate.",
      ],
      ["Section 173 is the police report sent when the investigation is complete. People call that report the challan. The trial starts from that report, or from a complaint under Chapter XVI."],
    ],
    points: [["Section 154: the FIR."], ["Section 167: further detention during investigation."], ["Section 173: the report to the magistrate."]],
    image: { src: "/home/features-library.webp", alt: "A woman in a library reading on a tablet, law books on the shelves behind her" },
    icon: "scroll",
    label: "Sections 154, 167 and 173",
  },
  {
    id: "bail",
    title: "Bail is Chapter XXXIX",
    paragraphs: [
      [
        "Sections 496 to 502 are the bail sections. Section 496 is bail in a bailable offence. Section 497 is bail in a non-bailable offence, and it sets out the cases in which the court refuses bail.",
      ],
      ["A direction to the police when an FIR is not registered is a different section. That power is in section 22-A, in the chapter on criminal courts, not in the bail chapter."],
    ],
    points: [["Section 496: bailable offences."], ["Section 497: non-bailable offences."], ["Section 22-A: a direction about registration."]],
    image: { src: "/home/features-lawyers.webp", alt: "An advocate in a black coat talking with a client across a desk" },
    icon: "scale",
    link: { label: "Read section 497", href: section("497") },
  },
  {
    id: "other-laws",
    title: "The CrPC, the PPC and the law of evidence",
    paragraphs: [
      [
        "An FIR names a ",
        { text: "PPC", href: SITE_HREFS.ppc },
        " section, or a section of a special criminal law. The police and the court then follow the CrPC. The court weighs the evidence under the Qanun-e-Shahadat Order, 1984.",
      ],
      ["A page of the CrPC tells you the step. It does not tell you whether the offence is made out. That depends on the facts and on the offence section."],
    ],
    points: [["PPC: the offence and its punishment."], ["CrPC: the steps of the case."], ["Qanun-e-Shahadat: the rules of evidence."]],
    image: { src: "/home/library-dict.webp", alt: "An open book with a green highlighter resting on a marked line" },
    icon: "file",
    link: { label: "Read the PPC", href: SITE_HREFS.ppc },
  },
];

const HOW = {
  eyebrow: "How to use this page",
  title: "Find and read a CrPC section",
  description: "Start from a section number if the FIR or the order names one. If you do not have a number, describe the step and ask.",
};

const STEPS: SiteStep[] = [
  {
    title: "Find the section",
    body: "Open a section from the list above, or ask which section covers this step of the case.",
    image: { src: "/home/how-ask.webp", alt: "An illustrated phone with an empty chat box and a green question mark" },
  },
  {
    title: "Read the wording",
    body: "Read the section, then the plain summary. The punishment is in the offence section, not here.",
    image: { src: "/home/how-answer.webp", alt: "An illustrated answer card tagged with a section symbol beside an open law book" },
  },
  {
    title: "Talk to a lawyer",
    body: "If it is about your own case, take the section number to a lawyer.",
    image: { src: "/home/how-next.webp", alt: "An illustrated open book beside a lawyer meeting a client" },
  },
];

const USE = {
  eyebrow: "Who reads the CrPC",
  title: "Complainants, accused persons, lawyers and students",
  description: "Most people open the CrPC to check one step: the FIR, a remand, bail, or the charge.",
  linkLabel: "See how",
};

const USE_ITEMS: SiteUseCase[] = [
  {
    title: "Complainants",
    body: "Read section 154 to see what an FIR is, and section 22-A if the police did not register the case.",
    href: SITE_HREFS.forIndividuals,
    image: { src: "/home/use-individuals.webp", alt: "A father and his daughter going through papers at home" },
  },
  {
    title: "People facing a case",
    body: "Read the bail sections in Chapter XXXIX, and section 167 if the question is remand.",
    href: SITE_HREFS.forIndividuals,
    image: { src: "/home/use-business.webp", alt: "A business owner reading a contract in her office" },
  },
  {
    title: "Lawyers",
    body: "Check the exact wording of the section named in the order before a hearing.",
    href: SITE_HREFS.forLawyers,
    image: { src: "/home/use-lawyers.webp", alt: "An advocate reviewing files on a laptop in a court bar room" },
  },
  {
    title: "Law students",
    body: "Read a chapter for class, then ask for a plain summary of one section.",
    href: SITE_HREFS.forLawStudents,
    image: { src: "/home/use-students.webp", alt: "Two law students studying together with law books and a laptop" },
  },
];

const CTA = {
  title: "Not sure which CrPC section applies?",
  body: "Describe the step in plain words. The answer names the section, and reading it is free.",
  primary: { label: "Ask a legal question", href: ASK_HREF } satisfies SiteLink,
  secondary: { label: "Find a lawyer", href: SITE_HREFS.lawyers } satisfies SiteLink,
  image: { src: "/home/features-ask.webp", alt: "An illustrated phone with a question, a green reply, a law book and a small set of scales" },
};

const PRICING = { eyebrow: "Pricing", title: "Reading the CrPC is free", description: "You only use credits when the AI writes an answer, a summary or a draft for you." };

const FAQ = { eyebrow: "FAQ", title: "Questions about the CrPC", description: "What the Code is, how it differs from the PPC, and what this page can and cannot tell you." };

const FAQ_ITEMS: SiteFaqItem[] = [
  { question: "What is the full form of CrPC?", answer: "CrPC stands for the Code of Criminal Procedure. The statute is the Code of Criminal Procedure, 1898, Act V of 1898." },
  {
    question: "When did the CrPC come into force?",
    answer: "It was passed on 22 March 1898 and came into force on 1 July 1898. It has been amended many times since, including the sections on justices of the peace.",
  },
  {
    question: "What is the difference between the CrPC and the PPC?",
    answer: "The PPC defines offences and their punishments. The CrPC sets out how a criminal case is handled, from the FIR to arrest, investigation, bail, trial and appeal.",
  },
  { question: "Which section is the FIR?", answer: "Section 154. It is the record of information about a cognizable offence given to the officer in charge of a police station." },
  { question: "Which section is bail?", answer: "Chapter XXXIX. Section 496 covers a bailable offence. Section 497 covers a non-bailable offence." },
  { question: "Is it free to read the CrPC here?", answer: "Yes. Reading any section is free. A credit is used only when the AI writes an answer or a summary for you." },
  { question: "Can this page say whether I will get bail?", answer: "No. It shows what the section says. Whether bail is granted depends on the facts of the case, which a lawyer can advise on." },
];

const BLOG = { title: "Guides on criminal procedure", description: "The FIR, pre-arrest bail, and a list of sections people ask about." };

const POSTS: SiteBlogPost[] = [
  {
    href: "/blogs/what-is-an-fir",
    topic: "FIR",
    title: "What is an FIR and how to register one",
    excerpt: "What an FIR is, where it is recorded, and what section 154 says.",
    image: { src: "/home/blog-fir.webp", alt: "A police station desk at night with a register open and an application being handed over" },
  },
  {
    href: "/blogs/pre-arrest-bail",
    topic: "Bail",
    title: "Pre-arrest bail in Pakistan",
    excerpt: "What pre-arrest bail is, and how it sits next to the bail sections in the CrPC.",
    image: { src: "/home/library-guides.webp", alt: "An illustrated path of steps leading to a courthouse" },
  },
  {
    href: "/blogs/law-sections-list-in-pakistan",
    topic: "Sections",
    title: "Common law sections in Pakistan, explained",
    excerpt: "A short guide to the section numbers people meet in an FIR or an order.",
    image: { src: "/home/features-summarizer.webp", alt: "A stack of judgment pages turning into a one-page summary card" },
  },
];

const EXPLORE: SiteExploreLink[] = [
  {
    title: "Pakistan Penal Code",
    body: "The offences and punishments an FIR usually names.",
    href: SITE_HREFS.ppc,
    image: { src: "/home/library-templates.webp", alt: "Illustrated letters and a certificate held with green paper clips" },
  },
  {
    title: "Code of Civil Procedure",
    body: "The procedure for a civil suit, which is a different case from a criminal one.",
    href: SITE_HREFS.cpc,
    image: { src: "/home/features-drafting.webp", alt: "A laptop, a signed document, a rubber stamp and green sticky notes on a desk" },
  },
  {
    title: "Constitution of Pakistan",
    body: "The safeguards on arrest, detention and a fair trial.",
    href: SITE_HREFS.constitution,
    image: { src: "/features/legal-ai-chat/hero.webp", alt: "A woman reading a green chat reply on her phone, beside a law book with a green ribbon" },
  },
  {
    title: "Contract Act, 1872",
    body: "When an agreement is a contract. A broken contract is usually a civil suit, not a CrPC case.",
    href: SITE_HREFS.contractAct,
    image: { src: "/home/blog-gratuity.webp", alt: "A factory worker shaking hands with a woman who is handing him an envelope" },
  },
];

export const CODE_OF_CRIMINAL_PROCEDURE = {
  slug: "code-of-criminal-procedure",
  path: ACT,
  title: "CrPC: the Code of Criminal Procedure",
  description: "CrPC is the Code of Criminal Procedure, 1898. Read how a criminal case moves, from the FIR and section 144 to bail. Free to read.",
  analyticsSection: "act_crpc_cta",
  legislation: { name: "Code of Criminal Procedure, 1898", alternateName: "CrPC", identifier: "Act V of 1898", datePassed: "1898-03-22" },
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
