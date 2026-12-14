import type { FeaturePageContent } from "../../_components/site-kit/feature-page/feature-page.types";
import { SITE_HREFS } from "../../_components/site-links/site-links.constants";
import { assetUrl } from "@/lib/assets";

const SEARCH_HREF = "/case-laws";

export const CASE_LAW_SEARCH = {
  slug: "case-law-search",
  path: SITE_HREFS.caseLawSearch,
  title: "Search the judgment library",
  description: "Search Pakistani judgments by words, court or year. Open the decision and read what the court wrote. The search does not predict your case.",
  sectionId: "case-law-search",
  analyticsSection: "case_law_search_cta",
  hero: {
    breadcrumbs: [
      { label: "Home", href: SITE_HREFS.home },
      { label: "Features", href: SITE_HREFS.features },
      { label: "Case law search", href: SITE_HREFS.caseLawSearch },
    ],
    title: "Search the judgment library",
    lead: "Search Pakistani judgments by words, court or year, then open the decision and read it.",
    note: "The result is the judgment, not a prediction of your case. Reading it is free. This is not legal advice on your case.",
    primary: { label: "Search judgments", href: SEARCH_HREF },
    secondary: { label: "Ask a question", href: SITE_HREFS.legalAiChat },
    image: { src: assetUrl("home/features-library.webp"), alt: "A woman in a library reading on a tablet, law books on the shelves behind her" },
    example: {
      question: "Find judgments on a dishonoured cheque.",
      paragraphs: [
        "Search those words, or narrow the court and the years. Open a result and read the decision the court wrote.",
        "If you do not know the words yet, ask the question first. The reply can name the judgment, and you open that decision here.",
      ],
      source: { label: "Ask which judgment to open", href: SITE_HREFS.legalAiChat },
    },
  },
  zFold: { eyebrow: "How you search", title: "Words, court, and year", description: "Type the words, narrow the court and the years, then read the judgment. You can also start from the home page." },
  rows: [
    {
      id: "words",
      title: "Search by words",
      paragraphs: [
        ["Type the words from the dispute: bail, nikah, gratuity, or a dishonoured cheque. The list shows judgments that match those words."],
        ["Open one result. The title is the case. The text is what the court wrote. Read that text, not only the title."],
      ],
      points: [["The words are yours."], ["Each result is one judgment."], ["You read the decision."]],
      image: { src: assetUrl("home/library-dict.webp"), alt: "An open book with a green highlighter resting on a marked line" },
      link: { label: "Search judgments", href: SEARCH_HREF },
    },
    {
      id: "court",
      title: "Narrow by court",
      paragraphs: [
        ["Filter the list by court when you need a decision from that court. A High Court judgment and a Supreme Court judgment are not the same result."],
        ["Open the judgment after you filter. The filter only shortens the list. The decision is still the source."],
      ],
      points: [["You can filter by court."], ["The court is named on the judgment."], ["Read the decision after you filter."]],
      image: { src: assetUrl("home/cta-court.webp"), alt: "Lawyers walking up the marble steps of a high court in the morning" },
    },
    {
      id: "year",
      title: "Narrow by year",
      paragraphs: [
        ["Set the years when you want decisions from that period. The library includes judgments from 1947 onward."],
        ["A newer judgment does not erase an older one by itself. Read the decision you opened and see what it says about earlier cases."],
      ],
      points: [["You can set a year range."], ["The year is on the judgment."], ["Read what that decision says."]],
      image: { src: assetUrl("home/library-acts.webp"), alt: "White shelves of green statute volumes beside an open book with a green ribbon" },
    },
    {
      id: "read",
      title: "Read the judgment, or ask if you cannot find it",
      paragraphs: [
        ["When the list is empty or the words are wrong, ask the question in plain words. The reply names a statute or a judgment, and you come back here to open it."],
        [
          "The search does not say how your case will end. For that, ",
          { text: "talk to a lawyer", href: SITE_HREFS.lawyers },
          ". You can also open the search from the ",
          { text: "home page", href: SITE_HREFS.home },
          ".",
        ],
      ],
      points: [["Ask when you do not know the words."], ["The search does not predict your case."], ["Reading a judgment is free."]],
      image: { src: assetUrl("home/features-lawyers.webp"), alt: "An advocate in a black coat talking with a client across a desk, a green plant by the window" },
      link: { label: "Ask a legal question", href: SITE_HREFS.legalAiChat },
    },
  ],
  howItWorks: { eyebrow: "How it works", title: "Search, open, read", description: "Three steps. The judgment you open is the source." },
  steps: [
    {
      title: "Type the words",
      body: "Add a court or a year range when you need a narrower list.",
      image: { src: assetUrl("home/how-ask.webp"), alt: "An illustrated phone with an empty chat box and a green question mark" },
    },
    {
      title: "Open a result",
      body: "Each result is one judgment. The court and the year are on it.",
      image: { src: assetUrl("home/how-answer.webp"), alt: "An illustrated answer card tagged with a section symbol beside an open law book" },
    },
    {
      title: "Read the decision",
      body: "Read what the court wrote. Ask a lawyer when you need advice on your own case.",
      image: { src: assetUrl("home/how-next.webp"), alt: "An illustrated open book beside a lawyer meeting a client" },
    },
  ],
  useCases: {
    eyebrow: "Who searches",
    title: "Lawyers, students, businesses and families",
    description: "Lawyers search before a hearing. Students search for a class judgment. Families search for a decision about property or a nikah.",
    linkLabel: "See questions",
  },
  useCaseItems: [
    {
      title: "Lawyers",
      body: "Search the court and the year before a hearing, then read the judgment you will cite.",
      href: SITE_HREFS.forLawyers,
      image: { src: assetUrl("home/use-lawyers.webp"), alt: "An advocate reviewing files on a laptop in a court bar room" },
    },
    {
      title: "Law students",
      body: "Search a topic from class and read the judgment, not only a note about it.",
      href: SITE_HREFS.forLawStudents,
      image: { src: assetUrl("home/use-students.webp"), alt: "Two law students studying together with law books and a laptop" },
    },
    {
      title: "Business owners",
      body: "Search decisions on a contract or a tax dispute, then read the judgment.",
      href: SITE_HREFS.forBusinesses,
      image: { src: assetUrl("home/use-business.webp"), alt: "A business owner reading a contract in her office" },
    },
    {
      title: "Families",
      body: "Search a property or family-court dispute, then read the decision yourself.",
      href: SITE_HREFS.forIndividuals,
      image: { src: assetUrl("home/use-individuals.webp"), alt: "A father and his daughter going through property papers at home" },
    },
    {
      title: "Couples",
      body: "Search judgments about a nikah or a family-court order, then read the decision.",
      href: SITE_HREFS.forIndividuals,
      image: { src: assetUrl("home/blog-mehr.webp"), alt: "A red bridal dress, a gold ring and a nikah nama on a white bedspread" },
    },
    {
      title: "Employees",
      body: "Search judgments on gratuity or unpaid wages, then read the decision.",
      href: SITE_HREFS.forIndividuals,
      image: { src: assetUrl("home/blog-gratuity.webp"), alt: "A factory worker shaking hands with a woman who is handing him an envelope" },
    },
  ],
  cta: {
    title: "Search the judgment you need",
    body: "Type the words, choose a court or a year, and open the decision. Reading it is free.",
    primary: { label: "Search judgments", href: SEARCH_HREF },
    secondary: { label: "Ask a question", href: SITE_HREFS.legalAiChat },
    image: { src: assetUrl("home/newsletter-rooftop.webp"), alt: "A man on a rooftop at dusk, reading a green screen on his phone" },
  },
  pricing: {
    eyebrow: "Pricing",
    title: "Reading a judgment is free",
    description: "Searching the library and reading a judgment do not use a credit. A credit is used when the AI writes an answer or a summary.",
  },
  faq: { eyebrow: "FAQ", title: "Questions about the judgment search", description: "What you can filter, what you should read, and what the search does not do." },
  faqItems: [
    { question: "What can I search by?", answer: "Words, court, and year. You can sort the list after that." },
    { question: "Does a result tell me who wins my case?", answer: "No. A result is a judgment. Read what that court wrote. It is not a prediction of your case." },
    { question: "Do I pay to read a judgment?", answer: "No. Searching and reading a judgment are free. A credit is used when the AI writes an answer or a summary." },
    { question: "What if I cannot find the case?", answer: "Ask the question in plain words. The reply names a statute or a judgment, and you can open that judgment here." },
    { question: "How do I read the citation on a result?", answer: "The citation is the short name of the judgment. Open the result and read the decision, not only the letters in the citation." },
    { question: "When do I still need a lawyer?", answer: "When you need advice on your own facts, or when you will cite the judgment in a hearing." },
  ],
  blog: { title: "After you find the judgment", description: "How to find a decision, how to read its citation, and why that reading is not legal advice." },
  posts: [
    {
      href: "/blogs/how-to-find-case-law-in-pakistan",
      topic: "Case law",
      title: "How to find case law in Pakistan",
      excerpt: "Go from a question to the judgment, then read the decision yourself.",
      image: { src: assetUrl("home/library-guides.webp"), alt: "An illustrated path of five steps leading to a courthouse and a signed paper" },
    },
    {
      href: "/blogs/how-to-read-case-citations",
      topic: "Citations",
      title: "How to read a Pakistani case citation",
      excerpt: "What the letters in a citation stand for, so you open the judgment you meant.",
      image: { src: assetUrl("home/features-ask.webp"), alt: "An illustrated phone with a question, a green reply, a law book and a small set of scales" },
    },
    {
      href: "/blogs/free-legal-advice-in-pakistan",
      topic: "Legal advice",
      title: "Free legal advice in Pakistan: your real options",
      excerpt: "Reading a judgment is free. Advice on your own case still needs a lawyer.",
      image: { src: assetUrl("home/blog-fir.webp"), alt: "A police station desk at night, a register open and a paper being handed over" },
    },
  ],
  exploreTitle: "The other tools",
  explore: [
    {
      title: "AI lawyer",
      body: "Ask a question when you do not know which judgment to open.",
      href: SITE_HREFS.legalAiChat,
      image: { src: assetUrl("features/legal-ai-chat-hero.webp"), alt: "A woman reading a green chat reply on her phone, beside a law book with a green ribbon" },
    },
    {
      title: "Document summarizer",
      body: "Summarize the judgment after you open it.",
      href: SITE_HREFS.documentSummarizer,
      image: { src: assetUrl("home/features-summarizer.webp"), alt: "A stack of judgment pages turning into a one-page summary card" },
    },
    {
      title: "Legal drafting",
      body: "Draft a notice or agreement after you have read the judgment.",
      href: SITE_HREFS.legalDrafting,
      image: { src: assetUrl("home/features-drafting.webp"), alt: "A laptop, an agreement on stamp paper, a rubber stamp and green sticky notes" },
    },
    {
      title: "All features",
      body: "Ask, summarize, draft, or search.",
      href: SITE_HREFS.features,
      image: { src: assetUrl("home/library-templates.webp"), alt: "Illustrated letters and a certificate held with green paper clips" },
    },
  ],
} satisfies FeaturePageContent;
