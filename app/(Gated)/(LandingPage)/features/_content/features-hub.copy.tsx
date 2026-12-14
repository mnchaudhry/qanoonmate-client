import type { FeaturePageContent } from "../../_components/site-kit/feature-page/feature-page.types";
import { SITE_HREFS } from "../../_components/site-links/site-links.constants";
import { assetUrl } from "@/lib/assets";

const ASK_HREF = "/chat";

export const FEATURES_HUB = {
  slug: "features",
  path: SITE_HREFS.features,
  title: "Ask, summarize, draft and search case law",
  description: "Ask a legal question, summarize a judgment, draft a rent agreement or notice, and search the judgment library. Reading the law is free.",
  sectionId: "features",
  analyticsSection: "features_cta",
  hero: {
    breadcrumbs: [
      { label: "Home", href: SITE_HREFS.home },
      { label: "Features", href: SITE_HREFS.features },
    ],
    title: "Ask, summarize, draft and search case law",
    lead: "QanoonMate has four tools for Pakistani law: a legal question, a summary, a draft, and a judgment search.",
    note: "Reading a statute or a judgment is free. A credit pays for the AI reply, the summary, or the draft. None of these is legal advice on your case.",
    primary: { label: "Ask a legal question", href: ASK_HREF },
    secondary: { label: "Read the law", href: SITE_HREFS.acts },
    image: { src: assetUrl("home/cta-court.webp"), alt: "Lawyers walking up the marble steps of a high court in the morning" },
    example: {
      question: "Which tool should I open?",
      paragraphs: [
        "Ask a question when you do not know the section. Summarize when the judgment or contract is too long. Draft when you need a rent agreement, affidavit or notice.",
        "Search the judgment library when you already want the court's decision. Each tool names the source, and you open that source and read it.",
      ],
      source: { label: "Ask a legal question", href: SITE_HREFS.legalAiChat },
    },
  },
  zFold: {
    eyebrow: "The four tools",
    title: "A question, a summary, a draft, or a judgment",
    description: "Pick the tool that matches the paper in front of you.",
    footerLink: { label: "Ask a legal question", href: ASK_HREF },
  },
  rows: [
    {
      id: "ask",
      title: "Ask a legal question",
      paragraphs: [
        [
          "Type the question in plain words. A bounced cheque, a rent dispute, a nikah, or a problem at work. You can also open these tools from the ",
          { text: "home page", href: SITE_HREFS.home },
          ".",
        ],
        ["The reply names the Act, section or judgment. Open it in the ", { text: "law library", href: SITE_HREFS.acts }, " and read the wording. The reply is not legal advice on your case."],
      ],
      points: [["Plain words are enough."], ["The reply names the statute or the judgment."], ["Reading that source does not use a credit."]],
      image: { src: assetUrl("home/features-ask.webp"), alt: "An illustrated phone with a question, a green reply, a law book and a small set of scales" },
      link: { label: "Open the AI lawyer", href: SITE_HREFS.legalAiChat },
    },
    {
      id: "summarize",
      title: "Summarize a long document",
      paragraphs: [
        ["Paste an Act section, a judgment, a file you upload, or a topic. The summary comes back shorter than the source."],
        ["Open the Act or the judgment and read it yourself. The summary is shorter than that text. It does not replace it."],
      ],
      points: [["Works on an Act, a case, a file, or a topic."], ["The summary is shorter than the source."], ["A credit pays for the summary."]],
      image: { src: assetUrl("home/features-summarizer.webp"), alt: "A stack of judgment pages turning into a one-page summary card" },
      link: { label: "Open the summarizer", href: SITE_HREFS.documentSummarizer },
    },
    {
      id: "draft",
      title: "Draft a rent agreement, affidavit or notice",
      paragraphs: [
        ["Open a paper in the usual format and fill the names, dates and amounts. A rent agreement, an affidavit, and a legal notice are the common ones."],
        ["Read the draft before you sign it or send it. It is not a document a court has accepted, and it is not legal advice on your case."],
      ],
      points: [["The format is the usual Pakistani paper."], ["You fill the facts."], ["A credit pays for the draft."]],
      image: { src: assetUrl("home/features-drafting.webp"), alt: "A laptop, an agreement on stamp paper, a rubber stamp and green sticky notes" },
      link: { label: "Open legal drafting", href: SITE_HREFS.legalDrafting },
    },
    {
      id: "search",
      title: "Search the judgment library",
      paragraphs: [
        ["Search by words, court or year. Open the judgment the result names and read what the court wrote."],
        ["The search finds the decision. It does not say how your own case will end. When you need that, ", { text: "talk to a lawyer", href: SITE_HREFS.lawyers }, "."],
      ],
      points: [["Filter by court and year."], ["You read the judgment yourself."], ["Searching the library does not use a credit."]],
      image: { src: assetUrl("home/features-library.webp"), alt: "A woman in a library reading on a tablet, law books on the shelves behind her" },
      link: { label: "Open case law search", href: SITE_HREFS.caseLawSearch },
    },
  ],
  howItWorks: { eyebrow: "How it works", title: "Pick the tool, then read the source", description: "The tool does one job. You still open the statute, the judgment, or the draft and read it." },
  steps: [
    {
      title: "Choose the job",
      body: "A question, a long document, a blank paper, or a judgment you need to find.",
      image: { src: assetUrl("home/how-ask.webp"), alt: "An illustrated phone with an empty chat box and a green question mark" },
    },
    {
      title: "Read the result",
      body: "The reply, summary, draft or search result names the source it used.",
      image: { src: assetUrl("home/how-answer.webp"), alt: "An illustrated answer card tagged with a section symbol beside an open law book" },
    },
    {
      title: "Open the source",
      body: "Read the Act, the judgment or the draft. Book a lawyer when the question is about your own case.",
      image: { src: assetUrl("home/how-next.webp"), alt: "An illustrated open book beside a lawyer meeting a client" },
    },
  ],
  useCases: {
    eyebrow: "Who uses it",
    title: "Lawyers, students, businesses and families",
    description: "Lawyers look up a section before a hearing. Students summarize a judgment for class. Families ask about property or a nikah.",
    linkLabel: "See questions",
  },
  useCaseItems: [
    {
      title: "Lawyers",
      body: "Find the section or judgment before a hearing, then open that source before you cite it.",
      href: SITE_HREFS.forLawyers,
      image: { src: assetUrl("home/use-lawyers.webp"), alt: "An advocate reviewing files on a laptop in a court bar room" },
    },
    {
      title: "Law students",
      body: "Summarize a judgment for class, then read the decision the summary names.",
      href: SITE_HREFS.forLawStudents,
      image: { src: assetUrl("home/use-students.webp"), alt: "Two law students studying together with law books and a laptop" },
    },
    {
      title: "Business owners",
      body: "Draft a contract or notice, then read the rule the draft is based on.",
      href: SITE_HREFS.forBusinesses,
      image: { src: assetUrl("home/use-business.webp"), alt: "A business owner reading a contract in her office" },
    },
    {
      title: "Families",
      body: "Ask about property, inheritance or a police matter, then read the section the reply names.",
      href: SITE_HREFS.forIndividuals,
      image: { src: assetUrl("home/use-individuals.webp"), alt: "A father and his daughter going through property papers at home" },
    },
    {
      title: "Couples",
      body: "Ask what a nikah nama records, then open the rule and read it yourself.",
      href: SITE_HREFS.forIndividuals,
      image: { src: assetUrl("home/blog-mehr.webp"), alt: "A red bridal dress, a gold ring and a nikah nama on a white bedspread" },
    },
    {
      title: "Employees",
      body: "Ask about gratuity or unpaid wages, then read the labour rule the reply names.",
      href: SITE_HREFS.forIndividuals,
      image: { src: assetUrl("home/blog-gratuity.webp"), alt: "A factory worker shaking hands with a woman who is handing him an envelope" },
    },
  ],
  cta: {
    title: "Start with the question",
    body: "If you do not know the section, ask it in plain words. The reply names the statute or the judgment.",
    primary: { label: "Ask a legal question", href: ASK_HREF },
    secondary: { label: "Read the law", href: SITE_HREFS.acts },
    image: { src: assetUrl("home/newsletter-rooftop.webp"), alt: "A man on a rooftop at dusk, reading a green screen on his phone" },
  },
  pricing: { eyebrow: "Pricing", title: "Credits pay for the AI step", description: "Reading a statute or a judgment is free. A credit is used when the AI writes an answer, a summary, or a draft." },
  faq: { eyebrow: "FAQ", title: "Questions about the four tools", description: "Which tool to open, what a credit pays for, and when you still need a lawyer." },
  faqItems: [
    {
      question: "Which tool do I open first?",
      answer: "If you have a question and no section number, ask it. If you already have a long judgment, summarize it. If you need a paper, draft it. If you need a decision, search the library.",
    },
    { question: "Is any of this legal advice?", answer: "No. The tools explain or prepare a paper from Pakistani law. Legal advice on your own case comes from a lawyer you book." },
    { question: "Do I pay to read the law?", answer: "No. Reading a statute or a judgment is free. A credit is used when the AI writes an answer, a summary, or a draft." },
    { question: "Where do I start if I am on the home page?", answer: "The home page opens the same four tools. You can start there or on this page." },
    { question: "Can I use more than one tool on the same problem?", answer: "Yes. You might search a judgment, summarize it, then ask which section it relied on." },
    { question: "When do I still need a lawyer?", answer: "When the question is about your own facts: what to file, what to sign, or how a court will treat your case." },
  ],
  blog: { title: "How to ask, how to read a citation, how to find a judgment", description: "Three guides that sit next to these tools." },
  posts: [
    {
      href: "/blogs/free-legal-advice-in-pakistan",
      topic: "Legal advice",
      title: "Free legal advice in Pakistan: your real options",
      excerpt: "What you can learn from the law for free, and why advice on your own case still needs a lawyer.",
      image: { src: assetUrl("home/blog-fir.webp"), alt: "A police station desk at night, a register open and a paper being handed over" },
    },
    {
      href: "/blogs/how-to-read-case-citations",
      topic: "Citations",
      title: "How to read a Pakistani case citation",
      excerpt: "What the letters in a citation stand for, so you can open the judgment a tool named.",
      image: { src: assetUrl("home/library-dict.webp"), alt: "An open book with a green highlighter resting on a marked line" },
    },
    {
      href: "/blogs/how-to-find-case-law-in-pakistan",
      topic: "Case law",
      title: "How to find case law in Pakistan",
      excerpt: "How to go from a question to the judgment, then read the decision yourself.",
      image: { src: assetUrl("home/library-guides.webp"), alt: "An illustrated path of five steps leading to a courthouse and a signed paper" },
    },
  ],
  exploreTitle: "Open one tool",
  explore: [
    {
      title: "AI lawyer",
      body: "Ask a question in plain words and get the statute or judgment named.",
      href: SITE_HREFS.legalAiChat,
      image: { src: assetUrl("features/legal-ai-chat-hero.webp"), alt: "A woman reading a green chat reply on her phone, beside a law book with a green ribbon" },
    },
    {
      title: "Document summarizer",
      body: "Turn a long Act, judgment or file into a short summary.",
      href: SITE_HREFS.documentSummarizer,
      image: { src: assetUrl("home/library-acts.webp"), alt: "White shelves of green statute volumes beside an open book with a green ribbon" },
    },
    {
      title: "Legal drafting",
      body: "Fill a rent agreement, affidavit or notice in the usual format.",
      href: SITE_HREFS.legalDrafting,
      image: { src: assetUrl("home/library-templates.webp"), alt: "Illustrated letters and a certificate held with green paper clips" },
    },
    {
      title: "Case law search",
      body: "Search the judgment library by words, court or year.",
      href: SITE_HREFS.caseLawSearch,
      image: { src: assetUrl("home/features-lawyers.webp"), alt: "An advocate in a black coat talking with a client across a desk, a green plant by the window" },
    },
  ],
} satisfies FeaturePageContent;
