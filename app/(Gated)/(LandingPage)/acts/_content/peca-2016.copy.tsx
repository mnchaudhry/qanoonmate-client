import type { ActChapter, ActKeySection, ActPageContent } from "../../_components/site-kit/act-page/act-page.types";
import type { SiteBlogPost, SiteExploreLink, SiteFaqItem, SiteLink, SiteStep, SiteUseCase, SiteZFoldRow } from "../../_components/site-kit/site-kit.types";
import { SITE_HREFS } from "../../_components/site-links/site-links.constants";

const ASK_HREF = "/chat";
const ACT = SITE_HREFS.peca;
const section = (number: string) => `${ACT}/section-${number.toLowerCase()}`;

const HERO = {
  breadcrumbs: [
    { label: "Home", href: SITE_HREFS.home },
    { label: "Acts", href: SITE_HREFS.acts },
    { label: "PECA", href: ACT },
  ] satisfies SiteLink[],
  badge: "Act XL of 2016",
  title: "Prevention of Electronic Crimes Act (PECA)",
  lead: "PECA is the short name for the Prevention of Electronic Crimes Act, 2016, the law that defines cyber offences in Pakistan and sets the maximum punishment for each one.",
  note: "Reading PECA on QanoonMate is free. The punishment shown on a section is the maximum that section sets. If you are not sure which section applies, ask in plain words.",
  primary: { label: "Find a section", href: "#chapters" },
  secondary: { label: "Ask which section applies", href: ASK_HREF },
  quickLinksLabel: "Most read sections",
  quickLinks: [
    { label: "3", href: section("3") },
    { label: "10", href: section("10") },
    { label: "14", href: section("14") },
    { label: "20", href: section("20") },
    { label: "21", href: section("21") },
    { label: "24", href: section("24") },
  ] satisfies SiteLink[],
  image: { src: "/home/features-ask.webp", alt: "An illustrated phone with a question, a green reply, a law book and a small set of scales" },
  facts: [
    { label: "Act number", value: "XL of 2016" },
    { label: "Assent", value: "18 August 2016" },
    { label: "In force", value: "18 August 2016" },
    { label: "Extent", value: "The whole of Pakistan" },
    { label: "Also reaches", value: "Citizens abroad, and acts outside Pakistan that affect a person or a system here" },
    { label: "Offences", value: "Chapter II, from section 3" },
  ],
};

const KEY_SECTIONS: ActKeySection[] = [
  {
    number: "3",
    title: "Unauthorized access to an information system or data",
    summary: "A person who, with dishonest intention, gains unauthorized access to an information system or to data.",
    punishment: "Up to 3 months, a fine up to Rs. 50,000, or both",
    chapter: "Ch. II",
    href: section("3"),
  },
  {
    number: "10",
    title: "Cyber terrorism",
    summary: "An offence under section 6, 7, 8 or 9, done or threatened to coerce the government or the public, to advance hatred, or to advance the objectives of a proscribed organization.",
    punishment: "Up to 14 years, a fine up to Rs. 50 million, or both",
    chapter: "Ch. II",
    href: section("10"),
  },
  {
    number: "14",
    title: "Electronic fraud",
    summary: "A person who, for wrongful gain, interferes with an information system or data, or deceives a person, in a way likely to cause damage or harm.",
    punishment: "Up to 2 years, a fine up to Rs. 10 million, or both",
    chapter: "Ch. II",
    href: section("14"),
  },
  {
    number: "20",
    title: "Offences against the dignity of a natural person",
    summary: "Intentionally and publicly exhibiting information through an information system which the person knows to be false, and which intimidates someone or harms their reputation or privacy.",
    punishment: "Up to 3 years, a fine up to Rs. 1 million, or both",
    chapter: "Ch. II",
    href: section("20"),
  },
  {
    number: "21",
    title: "Offences against the modesty of a natural person",
    summary:
      "Intentionally and publicly exhibiting or transmitting a sexually explicit image or video, or intimidating a person with one, to harm, take revenge, or blackmail. A higher maximum applies where the person is a minor.",
    punishment: "Up to 5 years, a fine up to Rs. 5 million, or both. Up to 7 years and a fine where the person is a minor",
    chapter: "Ch. II",
    href: section("21"),
  },
  {
    number: "24",
    title: "Cyber stalking",
    summary: "Using an information system to follow, monitor, watch or photograph a person, with intent to coerce, intimidate or harass, in the ways the section lists.",
    punishment: "Up to 3 years, a fine up to Rs. 1 million, or both. Up to 5 years, or a fine up to Rs. 10 million, or both, if the person is a minor",
    chapter: "Ch. II",
    href: section("24"),
  },
  {
    number: "26-A",
    title: "False and fake information",
    summary: "Intentionally disseminating information the person knows, or has reason to believe, to be false or fake and likely to cause fear, panic, disorder or unrest.",
    punishment: "Up to 3 years, a fine up to Rs. 2 million, or both",
    chapter: "Ch. II",
    href: section("26a"),
  },
];

const KEY = {
  eyebrow: "Key sections",
  title: "The most read PECA sections",
  description:
    "Each section has its own page with the wording and a plain summary. The punishment shown here is the maximum the section sets. Chapter II also contains offences against minors. Read those sections in full.",
  sections: KEY_SECTIONS,
  linkLabel: "Read the section",
  askCard: {
    title: "Looking for another section?",
    body: "Describe what happened online in plain words. The answer names the PECA section that covers it, and you read it yourself.",
    link: { label: "Ask a question", href: ASK_HREF },
  },
};

const CHAPTERS: ActChapter[] = [
  { number: "I", title: "Preliminary", range: "Sections 1 to 2" },
  { number: "I-A", title: "The Authority", range: "Added in 2025, from section 2-A" },
  { number: "I-B", title: "Enlistment", range: "Added in 2025" },
  { number: "I-C", title: "Social Media Protection Tribunal", range: "Added in 2025" },
  {
    number: "II",
    title: "Offences and punishments",
    range: "Sections 3 to 28",
    keySections: [
      { label: "10", href: section("10") },
      { label: "14", href: section("14") },
      { label: "24", href: section("24") },
    ],
  },
  { number: "III", title: "Investigation agency and procedural powers", range: "Sections 29 to 41" },
  { number: "IV", title: "International cooperation", range: "Section 42" },
  { number: "V", title: "Prosecution and trial of offences", range: "Sections 43 to 47" },
  { number: "VI", title: "Preventive measures", range: "Sections 48 to 49" },
  { number: "VII", title: "Miscellaneous", range: "From section 50" },
];

const CHAPTERS_BLOCK = {
  eyebrow: "Chapters",
  title: "Chapters of PECA",
  description:
    "The offences are in Chapter II. A 2025 amendment added chapters on an authority and a tribunal, and inserted section 26-A. Section 28 says the Pakistan Penal Code applies to these offences so far as it is consistent with this Act.",
  chapters: CHAPTERS,
  footnote: [
    "How a criminal case is tried is still the ",
    { text: "Code of Criminal Procedure", href: SITE_HREFS.crpc },
    ", except where this Act says otherwise. Section 50 names the CrPC among the laws this Act is read with.",
  ],
};

const Z_FOLD = {
  eyebrow: "About PECA",
  title: "How the Prevention of Electronic Crimes Act works",
  description: "What the Act covers, where the offences sit, and how the 2025 amendment changed the shape of the statute.",
  footerLink: { label: "Browse all Acts", href: SITE_HREFS.acts } satisfies SiteLink,
};

const ROWS: SiteZFoldRow[] = [
  {
    id: "covers",
    title: "What PECA covers",
    paragraphs: [
      [
        "PECA creates offences that are committed through an information system or data. Chapter II runs from unauthorized access, in section 3, through cyber terrorism, electronic fraud, offences against dignity and modesty, cyber stalking, spamming and spoofing.",
      ],
      [
        "The Act extends to the whole of Pakistan. It also applies to a citizen of Pakistan wherever he may be, and to an act outside Pakistan that affects a person, property, information system or data located in Pakistan.",
      ],
    ],
    points: [["Offences are in Chapter II."], ["Extent is the whole of Pakistan."], ["Some acts outside Pakistan are covered."]],
    image: { src: "/home/library-dict.webp", alt: "An open book with a green highlighter resting on a marked line" },
    icon: "book",
    label: "Act XL of 2016",
  },
  {
    id: "offences",
    title: "The punishment in the section is the maximum",
    paragraphs: [
      [
        "Each offence states its own maximum. Section 3 is unauthorized access, up to three months or a fine up to fifty thousand rupees, or both. Section 10 is cyber terrorism, up to fourteen years or a fine up to fifty million rupees, or both.",
      ],
      ["The figure on this page is the maximum the section allows. The court decides the sentence on the facts. Read the section for the full ingredients, including any explanation."],
    ],
    points: [["Section 3: unauthorized access."], ["Section 10: cyber terrorism."], ["The court sets the actual sentence."]],
    image: { src: "/home/features-library.webp", alt: "A woman in a library reading on a tablet, law books on the shelves behind her" },
    icon: "scale",
    label: "Chapter II",
  },
  {
    id: "amendment",
    title: "The Act was amended in 2025",
    paragraphs: [
      [
        "The Prevention of Electronic Crimes (Amendment) Act, 2025 added Chapter I-A, which establishes the Social Media Protection and Regulatory Authority, and added chapters on enlistment and a Social Media Protection Tribunal.",
      ],
      [
        "Section 26-A, on false and fake information likely to cause fear, panic, disorder or unrest, was inserted into Chapter II. Section 29 names the National Cyber Crime Investigation Agency as the investigation agency for offences under this Act.",
      ],
    ],
    points: [["Chapter I-A: the Authority."], ["Section 26-A: false and fake information."], ["Section 29: the investigation agency."]],
    image: { src: "/home/cta-court.webp", alt: "Lawyers walking up the marble steps of a high court in the morning" },
    icon: "file",
    label: "Amendment Act, 2025",
  },
  {
    id: "other-laws",
    title: "PECA is read with the PPC and the CrPC",
    paragraphs: [
      [
        "Section 28 says the ",
        { text: "Pakistan Penal Code", href: SITE_HREFS.ppc },
        " applies to offences under this Act, so far as it is consistent with PECA. Section 50 says the Act has effect together with the PPC, the ",
        { text: "Code of Criminal Procedure", href: SITE_HREFS.crpc },
        ", and the Qanun-e-Shahadat Order, 1984.",
      ],
      ["An online act can also be an offence under the PPC. The section of PECA is the place to start when the act was done through an information system."],
    ],
    points: [["Section 28: the PPC applies where it is consistent."], ["Section 50: PECA is read with the CrPC."], ["The offence section is still in Chapter II."]],
    image: { src: "/home/features-summarizer.webp", alt: "A stack of judgment pages turning into a one-page summary card" },
    icon: "scroll",
    link: { label: "Read the CrPC", href: SITE_HREFS.crpc },
  },
];

const HOW = {
  eyebrow: "How to use this page",
  title: "Find and read a PECA section",
  description: "Start from the section number if a notice names one. If you do not have a number, describe what happened online and ask.",
};

const STEPS: SiteStep[] = [
  {
    title: "Find the section",
    body: "Open a section from the list above, or ask which section covers what happened.",
    image: { src: "/home/how-ask.webp", alt: "An illustrated phone with an empty chat box and a green question mark" },
  },
  {
    title: "Read the wording",
    body: "Read the ingredients and the maximum punishment, then the plain summary.",
    image: { src: "/home/how-answer.webp", alt: "An illustrated answer card tagged with a section symbol beside an open law book" },
  },
  {
    title: "Talk to a lawyer",
    body: "If it is about your own case, take the section number to a lawyer.",
    image: { src: "/home/how-next.webp", alt: "An illustrated open book beside a lawyer meeting a client" },
  },
];

const USE = {
  eyebrow: "Who reads PECA",
  title: "People harmed online, accused persons, lawyers and students",
  description: "Most people open PECA to check one offence: unauthorized access, fraud, dignity, modesty or stalking.",
  linkLabel: "See how",
};

const USE_ITEMS: SiteUseCase[] = [
  {
    title: "People harmed online",
    body: "Read section 20, section 21 or section 24 to see what the offence requires.",
    href: SITE_HREFS.forIndividuals,
    image: { src: "/home/use-individuals.webp", alt: "A father and his daughter going through papers at home" },
  },
  {
    title: "People facing an allegation",
    body: "Read the section named in the notice, including the maximum punishment it sets.",
    href: SITE_HREFS.forIndividuals,
    image: { src: "/home/use-business.webp", alt: "A business owner reading a contract in her office" },
  },
  {
    title: "Lawyers",
    body: "Check the exact ingredients of the section before a hearing.",
    href: SITE_HREFS.forLawyers,
    image: { src: "/home/use-lawyers.webp", alt: "An advocate reviewing files on a laptop in a court bar room" },
  },
  {
    title: "Law students",
    body: "Read Chapter II for class, then ask for a plain summary of one section.",
    href: SITE_HREFS.forLawStudents,
    image: { src: "/home/use-students.webp", alt: "Two law students studying together with law books and a laptop" },
  },
];

const CTA = {
  title: "Not sure which PECA section applies?",
  body: "Describe what happened online in plain words. The answer names the section, and reading it is free.",
  primary: { label: "Ask a legal question", href: ASK_HREF } satisfies SiteLink,
  secondary: { label: "Find a lawyer", href: SITE_HREFS.lawyers } satisfies SiteLink,
  image: { src: "/home/features-lawyers.webp", alt: "An advocate in a black coat talking with a client across a desk" },
};

const PRICING = { eyebrow: "Pricing", title: "Reading PECA is free", description: "You only use credits when the AI writes an answer, a summary or a draft for you." };

const FAQ = { eyebrow: "FAQ", title: "Questions about PECA", description: "What the Act is, what the 2025 amendment added, and what this page can and cannot tell you." };

const FAQ_ITEMS: SiteFaqItem[] = [
  { question: "What is the full form of PECA?", answer: "PECA stands for the Prevention of Electronic Crimes Act. The statute is the Prevention of Electronic Crimes Act, 2016, Act XL of 2016." },
  { question: "When did PECA come into force?", answer: "It received the President's assent on 18 August 2016 and came into force at once. It extends to the whole of Pakistan." },
  {
    question: "What did the 2025 amendment add?",
    answer:
      "It added an authority, called the Social Media Protection and Regulatory Authority, a tribunal, and section 26-A on false and fake information. Section 29 names the National Cyber Crime Investigation Agency.",
  },
  {
    question: "Which section is cyber stalking?",
    answer: "Section 24. Section 20 is offences against dignity. Section 21 is offences against modesty, with a higher maximum where the person is a minor.",
  },
  { question: "Is the punishment on this page the one a court will give?", answer: "No. The punishment shown is the maximum the section allows. The court decides the sentence on the facts." },
  {
    question: "Does the PPC still apply?",
    answer: "Yes, so far as it is consistent with PECA. Section 28 says so. Section 50 also names the Code of Criminal Procedure and the Qanun-e-Shahadat Order.",
  },
  { question: "Is it free to read PECA here?", answer: "Yes. Reading a section is free. A credit is used only when the AI writes an answer or a summary for you." },
  { question: "Can this page say whether an online post is an offence?", answer: "No. It shows what the section says. Whether it applies depends on the facts, which a lawyer can advise on." },
];

const BLOG = { title: "Reading next to PECA", description: "The criminal procedure and the Penal Code that this Act is read with." };

const POSTS: SiteBlogPost[] = [
  {
    href: "/blogs/what-is-an-fir",
    topic: "Procedure",
    title: "What is an FIR and how to register one",
    excerpt: "What an FIR is. A PECA investigation still sits next to the Code of Criminal Procedure.",
    image: { src: "/home/library-guides.webp", alt: "An illustrated path of steps leading to a courthouse" },
  },
  {
    href: "/blogs/law-sections-list-in-pakistan",
    topic: "Sections",
    title: "Common law sections in Pakistan, explained",
    excerpt: "A short guide to section numbers, including the ones an FIR names.",
    image: { src: "/home/library-acts.webp", alt: "White shelves of green statute volumes beside an open book with a green ribbon" },
  },
  {
    href: "/blogs/defamation-law-in-pakistan",
    topic: "Reputation",
    title: "Defamation law in Pakistan",
    excerpt: "Defamation under its own law, which is a different statute from section 20 of PECA.",
    image: { src: "/features/legal-ai-chat/hero.webp", alt: "A woman reading a green chat reply on her phone, beside a law book with a green ribbon" },
  },
];

const EXPLORE: SiteExploreLink[] = [
  {
    title: "Code of Criminal Procedure",
    body: "How a criminal case moves. Section 50 of PECA names this Code.",
    href: SITE_HREFS.crpc,
    image: { src: "/home/features-drafting.webp", alt: "A laptop, a signed document, a rubber stamp and green sticky notes on a desk" },
  },
  {
    title: "Pakistan Penal Code",
    body: "The Penal Code applies to PECA offences so far as it is consistent with this Act.",
    href: SITE_HREFS.ppc,
    image: { src: "/home/library-templates.webp", alt: "Illustrated letters and a certificate held with green paper clips" },
  },
  {
    title: "Constitution of Pakistan",
    body: "The fundamental rights, including dignity, a fair trial and freedom of speech.",
    href: SITE_HREFS.constitution,
    image: { src: "/home/blog-fir.webp", alt: "A police station desk at night with a register open and an application being handed over" },
  },
  {
    title: "Contract Act, 1872",
    body: "When an online promise is also a contract. That is a civil question, not a PECA offence.",
    href: SITE_HREFS.contractAct,
    image: { src: "/home/blog-gratuity.webp", alt: "A factory worker shaking hands with a woman who is handing him an envelope" },
  },
];

export const PREVENTION_OF_ELECTRONIC_CRIMES = {
  slug: "peca-2016",
  path: ACT,
  title: "PECA: Prevention of Electronic Crimes Act",
  description: "PECA is the Prevention of Electronic Crimes Act, 2016. Read the cyber offences, from unauthorized access to cyber stalking. Free to read.",
  analyticsSection: "act_peca_cta",
  legislation: { name: "Prevention of Electronic Crimes Act, 2016", alternateName: "PECA", identifier: "Act XL of 2016", datePassed: "2016-08-18" },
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
