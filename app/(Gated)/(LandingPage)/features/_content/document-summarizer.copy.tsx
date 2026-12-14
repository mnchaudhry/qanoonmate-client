import type { FeaturePageContent } from "../../_components/site-kit/feature-page/feature-page.types";
import { SITE_HREFS } from "../../_components/site-links/site-links.constants";
import { assetUrl } from "@/lib/assets";

const SUMMARIZE_HREF = "/summarizers";

export const DOCUMENT_SUMMARIZER = {
  slug: "document-summarizer",
  path: SITE_HREFS.documentSummarizer,
  title: "Summarize a legal document",
  description: "Turn an Act, a judgment, or a file you upload into a short summary. Then open the source and read it. This is not legal advice on your case.",
  sectionId: "document-summarizer",
  analyticsSection: "document_summarizer_cta",
  hero: {
    breadcrumbs: [
      { label: "Home", href: SITE_HREFS.home },
      { label: "Features", href: SITE_HREFS.features },
      { label: "Summarizer", href: SITE_HREFS.documentSummarizer },
    ],
    title: "Summarize a legal document",
    lead: "The summarizer turns an Act, a judgment, a file, or a topic into a short summary.",
    note: "The summary is shorter than the source. You still open the Act or the judgment and read it. A credit pays for the summary. This is not legal advice on your case.",
    primary: { label: "Summarize a document", href: SUMMARIZE_HREF },
    secondary: { label: "Read the law", href: SITE_HREFS.acts },
    image: { src: assetUrl("home/features-summarizer.webp"), alt: "A stack of judgment pages turning into a one-page summary card" },
    example: {
      question: "Summarize this judgment before I read it.",
      paragraphs: [
        "The summary lists the points in a few lines and names the judgment it used. It does not replace the decision.",
        "Open the judgment and read what the court wrote. Use the summary to find the passage, then read that passage.",
      ],
      source: { label: "Search the judgment library", href: SITE_HREFS.caseLawSearch },
    },
  },
  zFold: { eyebrow: "What you can summarize", title: "An Act, a judgment, a file, or a topic", description: "Pick one source. The summary names that source." },
  rows: [
    {
      id: "act",
      title: "Summarize an Act",
      paragraphs: [
        [
          "Choose an Act in the library, such as the ",
          { text: "Pakistan Penal Code", href: SITE_HREFS.ppc },
          " or the ",
          { text: "Constitution", href: SITE_HREFS.constitution },
          ". The summary follows that text.",
        ],
        ["Open the section and read the wording. The summary does not change what the section says."],
      ],
      points: [["The Act is named."], ["You read the section yourself."], ["Reading the Act does not use a credit."]],
      image: { src: assetUrl("home/library-acts.webp"), alt: "White shelves of green statute volumes beside an open book with a green ribbon" },
      link: { label: "Browse Acts", href: SITE_HREFS.acts },
    },
    {
      id: "case",
      title: "Summarize a judgment",
      paragraphs: [
        ["Choose a judgment from the library. The summary names that case, so you know which decision the lines come from."],
        ["Open the judgment in ", { text: "case law", href: SITE_HREFS.caseLaws }, " and read the decision. The summary is the short version. The judgment is what the court wrote."],
      ],
      points: [["The case is named."], ["You can open the decision."], ["A credit pays for the summary."]],
      image: { src: assetUrl("home/features-library.webp"), alt: "A woman in a library reading on a tablet, law books on the shelves behind her" },
      link: { label: "Search judgments", href: SITE_HREFS.caseLawSearch },
    },
    {
      id: "document",
      title: "Summarize a file you upload",
      paragraphs: [
        ["Upload a contract, a notice, or another file. The summary follows that file, not a general essay about the topic."],
        ["Keep the file open beside the summary and check the lines against it. The summary can miss a clause. The file is the document."],
      ],
      points: [["The summary follows the file you uploaded."], ["Check the lines against the file."], ["The upload is the source."]],
      image: { src: assetUrl("home/library-templates.webp"), alt: "Illustrated letters and a certificate held with green paper clips" },
    },
    {
      id: "topic",
      title: "Summarize a topic",
      paragraphs: [
        [
          "Type a topic, such as bail or a nikah nama. The summary names the statute or judgment it used. You can also open the summarizer from the ",
          { text: "home page", href: SITE_HREFS.home },
          ".",
        ],
        ["This is not legal advice on your case. When the question is about your own facts, ", { text: "talk to a lawyer", href: SITE_HREFS.lawyers }, " and take the named source with you."],
      ],
      points: [["The topic summary names its source."], ["It does not advise on your facts."], ["You can start from the home page or here."]],
      image: { src: assetUrl("home/library-dict.webp"), alt: "An open book with a green highlighter resting on a marked line" },
      link: { label: "Ask a question instead", href: SITE_HREFS.legalAiChat },
    },
  ],
  howItWorks: { eyebrow: "How it works", title: "From a long text to a short summary", description: "Choose the source, read the summary, then open the source and check it." },
  steps: [
    {
      title: "Choose the source",
      body: "An Act, a judgment, a file you upload, or a topic.",
      image: { src: assetUrl("home/how-ask.webp"), alt: "An illustrated phone with an empty chat box and a green question mark" },
    },
    {
      title: "Read the summary",
      body: "The summary is a few short points. It names the source it used.",
      image: { src: assetUrl("home/how-answer.webp"), alt: "An illustrated answer card tagged with a section symbol beside an open law book" },
    },
    {
      title: "Open the source",
      body: "Read the Act, the judgment, or the file. A credit paid for the summary, not for that reading.",
      image: { src: assetUrl("home/how-next.webp"), alt: "An illustrated open book beside a lawyer meeting a client" },
    },
  ],
  useCases: {
    eyebrow: "Who summarizes",
    title: "Lawyers, students, businesses and families",
    description: "Lawyers summarize a judgment before a hearing. Students summarize an Act for class. Businesses summarize a contract.",
    linkLabel: "See questions",
  },
  useCaseItems: [
    {
      title: "Lawyers",
      body: "Summarize the judgment before a hearing, then read the passages you will cite.",
      href: SITE_HREFS.forLawyers,
      image: { src: assetUrl("home/use-lawyers.webp"), alt: "An advocate reviewing files on a laptop in a court bar room" },
    },
    {
      title: "Law students",
      body: "Summarize an Act or a judgment for class, then read the source the summary names.",
      href: SITE_HREFS.forLawStudents,
      image: { src: assetUrl("home/use-students.webp"), alt: "Two law students studying together with law books and a laptop" },
    },
    {
      title: "Business owners",
      body: "Summarize a contract or a tax notice, then read the clauses the summary flagged.",
      href: SITE_HREFS.forBusinesses,
      image: { src: assetUrl("home/use-business.webp"), alt: "A business owner reading a contract in her office" },
    },
    {
      title: "Families",
      body: "Summarize a property paper or a court order, then read the document yourself.",
      href: SITE_HREFS.forIndividuals,
      image: { src: assetUrl("home/use-individuals.webp"), alt: "A father and his daughter going through property papers at home" },
    },
    {
      title: "Couples",
      body: "Summarize a nikah nama or a family-court order, then read the paper.",
      href: SITE_HREFS.forIndividuals,
      image: { src: assetUrl("home/blog-mehr.webp"), alt: "A red bridal dress, a gold ring and a nikah nama on a white bedspread" },
    },
    {
      title: "Employees",
      body: "Summarize a termination letter or a gratuity paper, then read the labour rule it cites.",
      href: SITE_HREFS.forIndividuals,
      image: { src: assetUrl("home/blog-gratuity.webp"), alt: "A factory worker shaking hands with a woman who is handing him an envelope" },
    },
  ],
  cta: {
    title: "Summarize the document you have",
    body: "Choose an Act, a judgment, a file, or a topic. The summary names the source, and reading that source is free.",
    primary: { label: "Summarize a document", href: SUMMARIZE_HREF },
    secondary: { label: "Ask a question", href: SITE_HREFS.legalAiChat },
    image: { src: assetUrl("home/cta-court.webp"), alt: "Lawyers walking up the marble steps of a high court in the morning" },
  },
  pricing: { eyebrow: "Pricing", title: "A credit pays for the summary", description: "Reading a statute or a judgment is free. A credit is used when the AI writes the summary." },
  faq: { eyebrow: "FAQ", title: "Questions about summaries", description: "What you can summarize, what a credit pays for, and why you still read the source." },
  faqItems: [
    { question: "What can I summarize?", answer: "An Act, a judgment, a file you upload, or a topic. The summary follows that source." },
    { question: "Does the summary replace the judgment?", answer: "No. Open the judgment or the Act and read it. The summary is the short version." },
    { question: "Is a summary legal advice?", answer: "No. It shortens the source. Advice on your own case comes from a lawyer you book." },
    { question: "Do I pay to read the source?", answer: "No. Reading a statute or a judgment is free. A credit is used when the AI writes the summary." },
    { question: "What if the summary misses a line?", answer: "Check it against the file or the judgment. The source is the text that counts." },
    { question: "Can I ask a question instead?", answer: "Yes. If you do not have the document yet, ask the question in plain words and the reply will name the statute or the judgment." },
  ],
  blog: { title: "Read the source after the summary", description: "How to find a judgment, how to read its citation, and what free legal reading covers." },
  posts: [
    {
      href: "/blogs/how-to-find-case-law-in-pakistan",
      topic: "Case law",
      title: "How to find case law in Pakistan",
      excerpt: "Find the judgment, then summarize it and read the decision yourself.",
      image: { src: assetUrl("home/library-guides.webp"), alt: "An illustrated path of five steps leading to a courthouse and a signed paper" },
    },
    {
      href: "/blogs/how-to-read-case-citations",
      topic: "Citations",
      title: "How to read a Pakistani case citation",
      excerpt: "Read the citation on the summary so you can open the right judgment.",
      image: { src: assetUrl("home/blog-fir.webp"), alt: "A police station desk at night, a register open and a paper being handed over" },
    },
    {
      href: "/blogs/free-legal-advice-in-pakistan",
      topic: "Legal advice",
      title: "Free legal advice in Pakistan: your real options",
      excerpt: "A summary is free to read once you have it. Advice on your case still needs a lawyer.",
      image: { src: assetUrl("home/features-lawyers.webp"), alt: "An advocate in a black coat talking with a client across a desk, a green plant by the window" },
    },
  ],
  exploreTitle: "The other tools",
  explore: [
    {
      title: "AI lawyer",
      body: "Ask a question in plain words when you do not have the document yet.",
      href: SITE_HREFS.legalAiChat,
      image: { src: assetUrl("home/features-ask.webp"), alt: "An illustrated phone with a question, a green reply, a law book and a small set of scales" },
    },
    {
      title: "Legal drafting",
      body: "Fill a rent agreement, affidavit or notice in the usual format.",
      href: SITE_HREFS.legalDrafting,
      image: { src: assetUrl("home/features-drafting.webp"), alt: "A laptop, an agreement on stamp paper, a rubber stamp and green sticky notes" },
    },
    {
      title: "Case law search",
      body: "Find the judgment before you summarize it.",
      href: SITE_HREFS.caseLawSearch,
      image: { src: assetUrl("home/newsletter-rooftop.webp"), alt: "A man on a rooftop at dusk, reading a green screen on his phone" },
    },
    {
      title: "All features",
      body: "Ask, summarize, draft, or search. Pick the tool that matches the paper.",
      href: SITE_HREFS.features,
      image: { src: assetUrl("features/legal-ai-chat-hero.webp"), alt: "A woman reading a green chat reply on her phone, beside a law book with a green ribbon" },
    },
  ],
} satisfies FeaturePageContent;
