import { SITE_HREFS } from "../../_components/site-links/site-links.constants";
import type { UseCaseContent } from "./audience.types";
import { assetUrl } from "@/lib/assets";

const ASK_HREF = "/chat";

export const LAWYERS_USE_CASE: UseCaseContent = {
  slug: "lawyers",
  seo: {
    title: "QanoonMate for lawyers in Pakistan",
    description: "Lawyers ask QanoonMate for the section or judgment, then open that source and read it before they cite it. Reading the law is free.",
  },
  hero: {
    crumb: "Lawyers",
    eyebrow: "For lawyers",
    title: "QanoonMate for lawyers in Pakistan",
    lead: "QanoonMate for lawyers names the section or the judgment before a hearing, so you can open that source and read it.",
    primary: { label: "Ask a legal question", href: ASK_HREF },
    secondary: { label: "Search case law", href: SITE_HREFS.caseLawSearch },
    image: { src: assetUrl("home/use-lawyers.webp"), alt: "An advocate reviewing files on a laptop in a court bar room" },
    badge: { label: "Cited in the answer", value: "Section 489-F, Pakistan Penal Code" },
  },
  tasksTitle: "Find the source, then read it yourself",
  tasks: [
    {
      title: "Name the section before you cite it",
      body: "Ask for the offence, the procedure or the article. A cheque question often lands on the Pakistan Penal Code. A bail question often lands on the Code of Criminal Procedure. You read the wording.",
      link: { label: "Open the Penal Code", href: SITE_HREFS.ppc },
      image: { src: assetUrl("home/features-ask.webp"), alt: "An illustrated phone with a question, a green reply, a law book and a small set of scales" },
    },
    {
      title: "Name the judgment, then open the decision",
      body: "Ask which decision covers the point. The reply names the case. Open it and read what the court wrote. A citation is a pointer to that text.",
      link: { label: "Search case law", href: SITE_HREFS.caseLawSearch },
      image: { src: assetUrl("home/features-summarizer.webp"), alt: "A stack of judgment pages turning into a one-page summary card" },
    },
    {
      title: "A long judgment, shortened",
      body: "Paste a long decision into the summarizer when you need the holding before you read the full text. The summary is shorter than the judgment. Read the decision before you rely on a line from it.",
      link: { label: "Open the summarizer", href: SITE_HREFS.documentSummarizer },
      image: { src: assetUrl("home/features-drafting.webp"), alt: "A laptop, an agreement on stamp paper, a rubber stamp and green sticky notes" },
    },
    {
      title: "Advice to a client stays with you",
      body: "The chat explains what a section says. It does not tell your client what to do. The named section is the page you both can read.",
      link: { label: "Find a lawyer", href: SITE_HREFS.lawyers },
      image: { src: assetUrl("home/cta-court.webp"), alt: "Lawyers walking up the marble steps of a high court in the morning" },
    },
  ],
  join: {
    eyebrow: "Before the hearing",
    title: "Ask for the section, then cite what you have read",
    body: "This is not advice to your client. You read the wording, and you decide what to argue. Reading the Act is free. A credit pays for the answer or the summary.",
    points: ["Ask for the source in plain words.", "Open the section or the judgment and read it.", "Put it in the brief only after you have read it."],
    cta: { label: "Ask a legal question", href: ASK_HREF },
    image: { src: assetUrl("home/features-lawyers.webp"), alt: "An advocate in a black coat talking with a client across a desk, a green plant by the window" },
  },
  faqTitle: "Questions from lawyers",
  faqs: [
    { question: "Can I cite the chat in a brief?", answer: "Cite the statute or the judgment. The chat only names that source. Read it before you cite it." },
    { question: "Does a credit pay for reading an Act?", answer: "No. Reading an Act or a judgment is free. A credit pays for the AI answer, summary or draft." },
    { question: "Will it tell my client what to file?", answer: "No. It explains the section. The advice on what to file is yours." },
    { question: "Can I paste a judgment?", answer: "Yes, into the summarizer. Read the decision itself before you rely on the summary." },
    { question: "Which criminal statutes are in the library?", answer: "The Pakistan Penal Code and the Code of Criminal Procedure each have their own page, with the sections people ask about." },
    { question: "Is this a substitute for a law report?", answer: "No. When the reply names a case, open that decision and read it." },
  ],
};
