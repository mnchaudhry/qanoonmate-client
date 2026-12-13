import type { FeaturePageContent } from "../../../_components/site-kit/feature-page/feature-page.types";
import type { SiteBlogPost, SiteExploreLink, SiteFaqItem, SiteLink, SiteStep, SiteUseCase, SiteZFoldRow } from "../../../_components/site-kit/site-kit.types";
import { SITE_HREFS } from "../../../_components/site-links/site-links.constants";

const PAGE_PATH = "/acts/pakistan-penal-code";
const ASK_HREF = "/chat";
const ACTS_LIBRARY = "/knowledgebase/acts";
const SECTION_489F = "/acts/pakistan-penal-code/section-489-f";
const SECTION_420 = "/acts/pakistan-penal-code/section-420";
const SECTION_506 = "/acts/pakistan-penal-code/section-506";

const PAGE_TITLE = "PPC: the Pakistan Penal Code";

const PAGE_DESCRIPTION = "PPC is the Pakistan Penal Code, 1860. Read a section in the library for free, or ask which section applies. This is not legal advice on your case.";

export const PAKISTAN_PENAL_CODE = {
  slug: "pakistan-penal-code",
  path: PAGE_PATH,
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  sectionId: "pakistan-penal-code",
  analyticsSection: "ppc_cta",
  hero: {
    breadcrumbs: [
      { label: "Home", href: SITE_HREFS.home },
      { label: "Acts", href: SITE_HREFS.acts },
      { label: "Pakistan Penal Code", href: PAGE_PATH },
    ] satisfies SiteLink[],
    title: PAGE_TITLE,
    lead: "PPC is the short name for the Pakistan Penal Code, 1860, the statute that sets out criminal offences.",
    note: "Reading a section is free. A credit is used when QanoonMate writes an answer or a summary. This page does not decide a criminal case.",
    primary: { label: "Open the Acts library", href: ACTS_LIBRARY },
    secondary: { label: "Ask which section", href: ASK_HREF },
    image: { src: "/features/legal-ai-chat/hero.webp", alt: "A woman reading a green chat reply on her phone, beside a law book with a green ribbon" },
    example: {
      question: "What does PPC section 489-F say about a cheque?",
      paragraphs: [
        "The section page has the wording. This page does not tell you whether the cheque you were given is an offence.",
        "Open section 489-F and read it. For a different question, ask in the chat, then read the section the reply names.",
      ],
      source: { label: "Section 489-F", href: SECTION_489F },
    },
  },
  zFold: {
    eyebrow: "The Code",
    title: "The name, the section number, and the wording",
    description: "PPC means Pakistan Penal Code. You open the section by its number and read the words on that page.",
  },
  rows: [
    {
      id: "name",
      title: "PPC means Pakistan Penal Code",
      paragraphs: [
        ["People look up PPC to find the full form. The name is the Pakistan Penal Code, 1860. It is the statute that names criminal offences."],
        ["You can also start from the ", { text: "home page", href: SITE_HREFS.home }, " and ask which section covers a situation. The reply names the section. You still open it and read it."],
      ],
      points: [["PPC stands for Pakistan Penal Code."], ["The year on the statute is 1860."], ["It names offences. It is not the procedure code."]],
      image: { src: "/home/library-acts.webp", alt: "White shelves of green statute volumes beside an open book with a green ribbon" },
      link: { label: "Open the Acts library", href: ACTS_LIBRARY },
    },
    {
      id: "section",
      title: "Open the section by its number",
      paragraphs: [
        ["Each section has its own page. You look up the number, such as 489-F, 420 or 506, and read that page."],
        ["The ", { text: "Code of Criminal Procedure", href: SITE_HREFS.crpc }, " is a different statute. It covers how a criminal case moves. The PPC names the offence."],
      ],
      points: [["The section number is the way in."], ["The wording on the section page is the source."], ["A summary does not replace that wording."]],
      image: { src: "/home/features-ask.webp", alt: "An illustrated phone with a question, a green reply, a law book and a small set of scales" },
    },
    {
      id: "examples",
      title: "Sections people open first",
      paragraphs: [
        [
          { text: "Section 489-F", href: SECTION_489F },
          " is the cheque section. ",
          { text: "Section 420", href: SECTION_420 },
          " and ",
          { text: "Section 506", href: SECTION_506 },
          " each have their own page too. Open the one you were given and read it.",
        ],
        ["Do not treat a section number in a chat reply as a decision. The section page is the text. A lawyer reads it against your facts."],
      ],
      points: [["489-F is the cheque section."], ["420 and 506 are separate pages."], ["The section text is what you read, not a charge sheet."]],
      image: { src: "/home/library-dict.webp", alt: "An open book with a green highlighter resting on a marked line" },
    },
    {
      id: "advice",
      title: "Read the section, then ask a lawyer about your case",
      paragraphs: [
        ["This page explains how to find the Code and a section. It does not say whether you, or someone else, committed an offence."],
        ["When the question is about a police case, a cheque, or a hearing, take the section you read to a ", { text: "lawyer", href: SITE_HREFS.lawyers }, "."],
      ],
      points: [["Reading is not a verdict."], ["The chat names a section. You still read it."], ["Advice on your case comes from a lawyer."]],
      image: { src: "/home/features-lawyers.webp", alt: "An advocate in a black coat talking with a client across a desk, a green plant by the window" },
      link: { label: "Find a lawyer", href: SITE_HREFS.lawyers },
    },
  ] satisfies SiteZFoldRow[],
  howItWorks: { eyebrow: "How it works", title: "Find the number, open the page, read it", description: "Three steps. The section you open is the source." },
  steps: [
    {
      title: "Find the section number",
      body: "Use the number you were given, or ask which section covers the situation.",
      image: { src: "/home/how-ask.webp", alt: "An illustrated phone with an empty chat box and a green question mark" },
    },
    {
      title: "Open that section",
      body: "The section page has the wording. Read that page, not a paraphrase.",
      image: { src: "/home/how-answer.webp", alt: "An illustrated answer card tagged with a section symbol beside an open law book" },
    },
    {
      title: "Stop, or talk to a lawyer",
      body: "Reading is free. Book a lawyer when the question is about your own case.",
      image: { src: "/home/how-next.webp", alt: "An illustrated open book beside a lawyer meeting a client" },
    },
  ] satisfies SiteStep[],
  useCases: {
    eyebrow: "Who reads it",
    title: "Lawyers, students, families and people in a police case",
    description: "Lawyers open a section before a hearing. Students read an offence for class. Families open the section a police officer named.",
    linkLabel: "See questions",
  },
  useCaseItems: [
    {
      title: "Lawyers",
      body: "Open the section before you cite it in a hearing, and read the wording on that page.",
      href: SITE_HREFS.forLawyers,
      image: { src: "/home/use-lawyers.webp", alt: "An advocate reviewing files on a laptop in a court bar room" },
    },
    {
      title: "Law students",
      body: "Read the offence your class named, starting from the section number.",
      href: SITE_HREFS.forLawStudents,
      image: { src: "/home/use-students.webp", alt: "Two law students studying together with law books and a laptop" },
    },
    {
      title: "Business owners",
      body: "Open the cheque section when a cheque is dishonoured, then read the wording.",
      href: SITE_HREFS.forBusinesses,
      image: { src: "/home/use-business.webp", alt: "A business owner reading a contract in her office" },
    },
    {
      title: "Families",
      body: "Open the section a relative was told, and read it before you decide what to do.",
      href: SITE_HREFS.forIndividuals,
      image: { src: "/home/use-individuals.webp", alt: "A father and his daughter going through property papers at home" },
    },
    {
      title: "People at a police station",
      body: "Ask which PPC section the complaint names, then open that section and read it.",
      href: SITE_HREFS.forIndividuals,
      image: { src: "/home/blog-fir.webp", alt: "A police station desk at night, a register open and a paper being handed over" },
    },
    {
      title: "People going to court",
      body: "Take the section you read to the lawyer who is handling the hearing.",
      href: SITE_HREFS.lawyers,
      image: { src: "/home/cta-court.webp", alt: "Lawyers walking up the marble steps of a high court in the morning" },
    },
  ] satisfies SiteUseCase[],
  cta: {
    title: "Open a section, or ask which one applies",
    body: "The Acts library is where you read the wording. The chat names a section when you do not have the number yet.",
    primary: { label: "Open the Acts library", href: ACTS_LIBRARY },
    secondary: { label: "Ask which section", href: ASK_HREF },
    image: { src: "/home/newsletter-rooftop.webp", alt: "A man on a rooftop at dusk, reading a green screen on his phone" },
  },
  pricing: {
    eyebrow: "Pricing",
    title: "Reading a section is free",
    description: "Opening the Pakistan Penal Code does not use a credit. A credit is used when the AI writes an answer or a summary.",
  },
  faq: { eyebrow: "FAQ", title: "Questions about the PPC", description: "What the letters stand for, how a section page works, and when you still need a lawyer." },
  faqItems: [
    { question: "What is the full form of PPC?", answer: "PPC means Pakistan Penal Code. The statute is the Pakistan Penal Code, 1860." },
    { question: "Is the PPC the same as the CrPC?", answer: "No. The PPC names criminal offences. The Code of Criminal Procedure covers how a criminal case moves." },
    { question: "Do I pay to read a section?", answer: "No. Reading a section is free. A credit is used when the AI writes an answer or a summary of that section." },
    { question: "Does this page say whether I committed an offence?", answer: "No. It shows you where to read the section. A decision about your case comes from a lawyer, and then from a court." },
    { question: "Where do I read section 489-F?", answer: "Open the section 489-F page and read the wording there. This overview only points you to it." },
    { question: "What if I do not know the section number?", answer: "Ask in the chat in plain words. The reply names a section. You then open that section and read it." },
  ] satisfies SiteFaqItem[],
  blog: { title: "After you find the section", description: "How to read a citation, how to find a judgment, and what free reading covers." },
  posts: [
    {
      href: "/blogs/how-to-read-case-citations",
      topic: "Citations",
      title: "How to read a Pakistani case citation",
      excerpt: "What the letters in a citation stand for, so you can find the judgment named next to a section.",
      image: { src: "/home/library-guides.webp", alt: "An illustrated path of five steps leading to a courthouse and a signed paper" },
    },
    {
      href: "/blogs/how-to-find-case-law-in-pakistan",
      topic: "Case law",
      title: "How to find case law in Pakistan",
      excerpt: "How to go from a section to the judgment, then read the decision yourself.",
      image: { src: "/home/features-library.webp", alt: "A woman in a library reading on a tablet, law books on the shelves behind her" },
    },
    {
      href: "/blogs/free-legal-advice-in-pakistan",
      topic: "Legal advice",
      title: "Free legal advice in Pakistan: your real options",
      excerpt: "What you can learn by reading the statute, and why advice on your own case still needs a lawyer.",
      image: { src: "/home/blog-mehr.webp", alt: "A red bridal dress, a gold ring and a nikah nama on a white bedspread" },
    },
  ] satisfies SiteBlogPost[],
  exploreTitle: "The procedure code, the chat, and the judgments",
  explore: [
    {
      title: "Code of Criminal Procedure",
      body: "The statute for how a criminal case moves, separate from the offences in the PPC.",
      href: SITE_HREFS.crpc,
      image: { src: "/home/library-templates.webp", alt: "Illustrated letters and a certificate held with green paper clips" },
    },
    {
      title: "AI lawyer",
      body: "Ask which PPC section covers a situation, then open the section it names.",
      href: SITE_HREFS.legalAiChat,
      image: { src: "/home/features-drafting.webp", alt: "A laptop, an agreement on stamp paper, a rubber stamp and green sticky notes" },
    },
    {
      title: "Search case law",
      body: "Find a judgment that discusses the section you just read.",
      href: SITE_HREFS.caseLawSearch,
      image: { src: "/home/blog-gratuity.webp", alt: "A factory worker shaking hands with a woman who is handing him an envelope" },
    },
    {
      title: "Summarize a section",
      body: "Turn a long section into a short summary, then go back and read the section.",
      href: SITE_HREFS.documentSummarizer,
      image: { src: "/home/features-summarizer.webp", alt: "A stack of judgment pages turning into a one-page summary card" },
    },
  ] satisfies SiteExploreLink[],
} satisfies FeaturePageContent;
