import type { FeaturePageContent } from "../../_components/site-kit/feature-page/feature-page.types";
import { SITE_HREFS } from "../../_components/site-links/site-links.constants";
import { assetUrl } from "@/lib/assets";

const DRAFT_HREF = "/templates";

export const LEGAL_DRAFTING = {
  slug: "legal-drafting",
  path: SITE_HREFS.legalDrafting,
  title: "Draft a rent agreement or notice",
  description: "Open a rent agreement, affidavit or legal notice in the usual format and fill the facts. Read the draft before you sign it. This is not legal advice.",
  sectionId: "legal-drafting",
  analyticsSection: "legal_drafting_cta",
  hero: {
    breadcrumbs: [
      { label: "Home", href: SITE_HREFS.home },
      { label: "Features", href: SITE_HREFS.features },
      { label: "Drafting", href: SITE_HREFS.legalDrafting },
    ],
    title: "Draft a rent agreement or notice",
    lead: "Legal drafting opens a paper in the usual Pakistani format and you fill the names, dates and amounts.",
    note: "Read the draft before you sign it or send it. It is not a document a court has accepted. A credit pays for the draft. This is not legal advice on your case.",
    primary: { label: "Open a draft", href: DRAFT_HREF },
    secondary: { label: "See templates", href: SITE_HREFS.templates },
    image: { src: assetUrl("home/features-drafting.webp"), alt: "A laptop, an agreement on stamp paper, a rubber stamp and green sticky notes" },
    example: {
      question: "I need a rent agreement for a house in Lahore.",
      paragraphs: [
        "Open the rent agreement format. Fill the landlord, the tenant, the rent, the address and the dates.",
        "Read every clause before anyone signs. The draft is a starting paper. It does not register the tenancy and it does not advise you on this house.",
      ],
      source: { label: "Rent agreement format", href: SITE_HREFS.templates },
    },
  },
  zFold: {
    eyebrow: "Papers you can draft",
    title: "A rent agreement, an affidavit, or a notice",
    description: "Pick the paper. Fill the facts. Read it before you sign. You can also open drafting from the home page.",
  },
  rows: [
    {
      id: "rent",
      title: "Draft a rent agreement",
      paragraphs: [
        ["The rent agreement names the landlord, the tenant, the property, the rent and the term. Fill those from your own papers."],
        ["Read the clauses on deposit, repair and notice. The format is a start. It does not register the agreement with the authority."],
      ],
      points: [["Names, address, rent and dates."], ["You read the clauses."], ["Registration is a separate step."]],
      image: { src: assetUrl("home/use-business.webp"), alt: "A business owner reading a contract in her office" },
      link: { label: "Rent agreement format", href: SITE_HREFS.templates },
    },
    {
      id: "affidavit",
      title: "Draft an affidavit",
      paragraphs: [
        ["An affidavit is a signed statement of facts. Fill what you personally know. Do not copy facts from someone else's paper."],
        ["You swear or affirm it before the official who takes affidavits. The draft is the text. The oath is the step after it."],
      ],
      points: [["The facts must be yours."], ["The oath comes after the draft."], ["Read it before you sign."]],
      image: { src: assetUrl("home/library-templates.webp"), alt: "Illustrated letters and a certificate held with green paper clips" },
      link: { label: "Affidavit format", href: SITE_HREFS.templates },
    },
    {
      id: "notice",
      title: "Draft a legal notice",
      paragraphs: [
        ["A legal notice states what happened, what you want, and the time you are giving. Fill those from your letters and receipts."],
        ["Read the notice before you send it. Sending it is your decision. The draft does not file a case."],
      ],
      points: [["State the facts and what you want."], ["You decide whether to send it."], ["A notice is not a court case."]],
      image: { src: assetUrl("home/blog-fir.webp"), alt: "A police station desk at night, a register open and a paper being handed over" },
      link: { label: "Legal notice format", href: SITE_HREFS.templates },
    },
    {
      id: "review",
      title: "Read the draft, then ask a lawyer if you need one",
      paragraphs: [
        ["The draft uses a usual format. It does not know your dispute. When the paper will be signed, filed, or relied on in court, ", { text: "talk to a lawyer", href: SITE_HREFS.lawyers }, "."],
        ["You can also open this from the ", { text: "home page", href: SITE_HREFS.home }, ". A credit pays for the draft. Reading a statute is still free."],
      ],
      points: [["The format is usual, not custom advice."], ["A lawyer reviews a paper you will rely on."], ["A credit pays for the draft."]],
      image: { src: assetUrl("home/features-lawyers.webp"), alt: "An advocate in a black coat talking with a client across a desk, a green plant by the window" },
      link: { label: "Find a lawyer", href: SITE_HREFS.lawyers },
    },
  ],
  howItWorks: { eyebrow: "How it works", title: "Pick the paper, fill the facts, read it", description: "The format is already the usual one. Your job is the facts, then a careful read." },
  steps: [
    {
      title: "Pick the paper",
      body: "A rent agreement, an affidavit, a legal notice, or another draft in the library.",
      image: { src: assetUrl("home/how-ask.webp"), alt: "An illustrated phone with an empty chat box and a green question mark" },
    },
    {
      title: "Fill the facts",
      body: "Names, dates, amounts and the address. Leave out anything you are not sure of.",
      image: { src: assetUrl("home/how-answer.webp"), alt: "An illustrated answer card tagged with a section symbol beside an open law book" },
    },
    {
      title: "Read before you sign",
      body: "Check every clause. Book a lawyer when the paper will be filed or relied on.",
      image: { src: assetUrl("home/how-next.webp"), alt: "An illustrated open book beside a lawyer meeting a client" },
    },
  ],
  useCases: {
    eyebrow: "Who drafts",
    title: "Landlords, businesses, families and lawyers",
    description: "Landlords draft a rent agreement. Businesses draft a notice. Lawyers start from a usual format and then edit it.",
    linkLabel: "See questions",
  },
  useCaseItems: [
    {
      title: "Lawyers",
      body: "Start from the usual format, then edit the clauses for the client before anyone signs.",
      href: SITE_HREFS.forLawyers,
      image: { src: assetUrl("home/use-lawyers.webp"), alt: "An advocate reviewing files on a laptop in a court bar room" },
    },
    {
      title: "Law students",
      body: "Read a rent agreement or affidavit format and compare it with the Act it follows.",
      href: SITE_HREFS.forLawStudents,
      image: { src: assetUrl("home/use-students.webp"), alt: "Two law students studying together with law books and a laptop" },
    },
    {
      title: "Business owners",
      body: "Draft a notice or an agreement, then read the clauses on payment and notice period.",
      href: SITE_HREFS.forBusinesses,
      image: { src: assetUrl("home/library-acts.webp"), alt: "White shelves of green statute volumes beside an open book with a green ribbon" },
    },
    {
      title: "Families",
      body: "Draft an affidavit of facts you know, then read it before you swear it.",
      href: SITE_HREFS.forIndividuals,
      image: { src: assetUrl("home/use-individuals.webp"), alt: "A father and his daughter going through property papers at home" },
    },
    {
      title: "Couples",
      body: "Read a family-law paper such as a nikah record before you treat a draft as final.",
      href: SITE_HREFS.forIndividuals,
      image: { src: assetUrl("home/blog-mehr.webp"), alt: "A red bridal dress, a gold ring and a nikah nama on a white bedspread" },
    },
    {
      title: "Employees",
      body: "Draft a reply to a warning or a gratuity letter, then read the labour rule it cites.",
      href: SITE_HREFS.forIndividuals,
      image: { src: assetUrl("home/blog-gratuity.webp"), alt: "A factory worker shaking hands with a woman who is handing him an envelope" },
    },
  ],
  cta: {
    title: "Open the paper you need",
    body: "A rent agreement, an affidavit, or a legal notice. Fill the facts, then read the draft before you sign.",
    primary: { label: "Open a draft", href: DRAFT_HREF },
    secondary: { label: "Ask a question", href: SITE_HREFS.legalAiChat },
    image: { src: assetUrl("home/newsletter-rooftop.webp"), alt: "A man on a rooftop at dusk, reading a green screen on his phone" },
  },
  pricing: { eyebrow: "Pricing", title: "A credit pays for the draft", description: "Reading a statute is free. A credit is used when QanoonMate prepares the draft." },
  faq: { eyebrow: "FAQ", title: "Questions about drafts", description: "Which papers you can open, what you must read, and when a lawyer should see the paper." },
  faqItems: [
    { question: "Which papers can I draft?", answer: "A rent agreement, an affidavit, a legal notice, and the other formats in the drafts library." },
    { question: "Is the draft ready to file?", answer: "No. Read it, fill only facts you know, and have a lawyer review it before you file it or rely on it in court." },
    { question: "Does a rent agreement draft register the tenancy?", answer: "No. The draft is the text. Registration with the authority is a separate step." },
    { question: "Is this legal advice?", answer: "No. The draft is a usual format with your facts filled in. Advice on your case comes from a lawyer." },
    { question: "Do I pay to read a statute?", answer: "No. Reading a statute is free. A credit is used when the draft is prepared." },
    { question: "What if I do not know which paper I need?", answer: "Ask the question in plain words first. The reply names the statute or the judgment, and you can draft after that." },
  ],
  blog: { title: "Formats that sit next to this draft", description: "The rent agreement, the affidavit, and the legal notice each have their own page." },
  posts: [
    {
      href: SITE_HREFS.templates,
      topic: "Rent",
      title: "Rent agreement format",
      excerpt: "The clauses a rent agreement usually carries, and what you fill in yourself.",
      image: { src: assetUrl("home/library-guides.webp"), alt: "An illustrated path of five steps leading to a courthouse and a signed paper" },
    },
    {
      href: SITE_HREFS.templates,
      topic: "Affidavit",
      title: "Affidavit format",
      excerpt: "What an affidavit states, and why the oath comes after the draft.",
      image: { src: assetUrl("home/library-dict.webp"), alt: "An open book with a green highlighter resting on a marked line" },
    },
    {
      href: SITE_HREFS.templates,
      topic: "Notice",
      title: "Legal notice format",
      excerpt: "What a notice should say, and why sending it is still your decision.",
      image: { src: assetUrl("home/features-ask.webp"), alt: "An illustrated phone with a question, a green reply, a law book and a small set of scales" },
    },
  ],
  exploreTitle: "The other tools",
  explore: [
    {
      title: "AI lawyer",
      body: "Ask which paper you need before you draft it.",
      href: SITE_HREFS.legalAiChat,
      image: { src: assetUrl("features/legal-ai-chat-hero.webp"), alt: "A woman reading a green chat reply on her phone, beside a law book with a green ribbon" },
    },
    {
      title: "Document summarizer",
      body: "Summarize a contract you were sent before you draft a reply.",
      href: SITE_HREFS.documentSummarizer,
      image: { src: assetUrl("home/features-summarizer.webp"), alt: "A stack of judgment pages turning into a one-page summary card" },
    },
    {
      title: "Case law search",
      body: "Find a judgment that discusses the clause you are drafting.",
      href: SITE_HREFS.caseLawSearch,
      image: { src: assetUrl("home/features-library.webp"), alt: "A woman in a library reading on a tablet, law books on the shelves behind her" },
    },
    {
      title: "All features",
      body: "Ask, summarize, draft, or search.",
      href: SITE_HREFS.features,
      image: { src: assetUrl("home/cta-court.webp"), alt: "Lawyers walking up the marble steps of a high court in the morning" },
    },
  ],
} satisfies FeaturePageContent;
