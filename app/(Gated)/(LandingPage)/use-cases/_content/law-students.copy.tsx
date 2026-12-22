import { SITE_HREFS } from "../../_components/site-links/site-links.constants";
import type { UseCaseContent } from "./audience.types";
import { assetUrl } from "@/lib/assets";

const ASK_HREF = "/chat";

export const LAW_STUDENTS_USE_CASE: UseCaseContent = {
  slug: "law-students",
  seo: {
    title: "QanoonMate for law students in Pakistan",
    description: "Law students ask which Act or judgment covers a class topic, then open that source and read it. Reading the statute is free.",
  },
  hero: {
    crumb: "Law students",
    eyebrow: "For law students",
    title: "QanoonMate for law students in Pakistan",
    lead: "QanoonMate for law students names the Act or the judgment behind a class topic, so you can open that source and read it.",
    primary: { label: "Ask a legal question", href: ASK_HREF },
    secondary: { label: "Read the Constitution", href: SITE_HREFS.constitution },
    image: { src: assetUrl("home/use-students.webp"), alt: "Two law students studying together with law books and a laptop" },
    badge: { label: "Start here for a writ", value: "Article 199, Constitution of Pakistan" },
  },
  tasksTitle: "Start from the topic, then read the Act",
  tasks: [
    {
      title: "Ask about the topic from class",
      body: "Type the topic in plain words. Fundamental rights, a contract, a company, or a criminal offence. The reply names the Act. You do not need the section number to begin.",
      link: { label: "Open the Constitution", href: SITE_HREFS.constitution },
      image: { src: assetUrl("home/library-acts.webp"), alt: "White shelves of green statute volumes beside an open book with a green ribbon" },
    },
    {
      title: "Read the citation, then the judgment",
      body: "When the reply names a case, the letters in the citation tell you which report it is in. Open the decision and read it. Quoting the chat is not quoting the court.",
      link: { label: "Search case law", href: SITE_HREFS.caseLawSearch },
      image: { src: assetUrl("home/library-dict.webp"), alt: "An open book with a green highlighter resting on a marked line" },
    },
    {
      title: "Procedure has its own Codes",
      body: "A civil suit question often belongs in the Code of Civil Procedure. A criminal case question often belongs in the Code of Criminal Procedure. Open that Code and read the section, including any illustration under it.",
      link: { label: "Open the Code of Civil Procedure", href: SITE_HREFS.cpc },
      image: { src: assetUrl("home/features-library.webp"), alt: "A woman in a library reading on a tablet, law books on the shelves behind her" },
    },
    {
      title: "Read the statute before the exam",
      body: "A summary can shorten a long article. The article is still the text the exam is about. Use the summarizer to see the shape of a chapter, then go back and read the chapter.",
      link: { label: "Open the summarizer", href: SITE_HREFS.documentSummarizer },
      image: { src: assetUrl("home/features-summarizer.webp"), alt: "A stack of judgment pages turning into a one-page summary card" },
    },
  ],
  join: {
    eyebrow: "For class",
    title: "Ask about the topic from today's class",
    body: "The chat is a way into the statute. It is not a set of notes you can submit as your own work. The reply names the Act or the judgment. Opening it is free.",
    points: ["Ask about the topic in the words from class.", "Open the Act it names and read the article or the section.", "If a case is named, read the decision the court wrote."],
    cta: { label: "Ask a legal question", href: ASK_HREF },
    image: { src: assetUrl("features/legal-ai-chat-hero.webp"), alt: "A woman reading a green chat reply on her phone, beside a law book with a green ribbon" },
  },
  faqTitle: "Questions from law students",
  faqs: [
    { question: "Can I submit the chat as my assignment?", answer: "No. The chat names a source. Your writing has to come from reading that source." },
    { question: "Do I need the section number first?", answer: "No. Ask about the topic. The reply names the section, and you open it." },
    { question: "Is reading the Constitution free?", answer: "Yes. Opening an Act or a judgment does not use a credit." },
    { question: "What if the reply names a case?", answer: "Open that judgment and read the decision. A citation is the address of the case." },
    { question: "Which Codes cover procedure?", answer: "The Code of Civil Procedure for civil suits, and the Code of Criminal Procedure for criminal cases." },
    { question: "Does this replace a textbook?", answer: "No. It points you at the statute and the judgment. Read those." },
  ],
};
