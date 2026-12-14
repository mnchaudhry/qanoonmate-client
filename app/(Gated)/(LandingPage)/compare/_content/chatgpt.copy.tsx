import type { CompareContent } from "./compare.types";
import { assetUrl } from "@/lib/assets";

const ASK_HREF = "/chat";

export const CHATGPT_COMPARE: CompareContent = {
  slug: "chatgpt",
  competitor: "ChatGPT",
  seo: {
    title: "QanoonMate compared with ChatGPT",
    description: "QanoonMate compared with ChatGPT: ask about Pakistani law and open the statute or judgment the answer names. That page is in this library.",
  },
  hero: {
    crumb: "QanoonMate vs ChatGPT",
    title: "QanoonMate compared with ChatGPT",
    lead: "QanoonMate compared with ChatGPT: ChatGPT answers many subjects, and QanoonMate names a Pakistani statute or judgment you open on this site.",
    oursLine: "Built for Pakistani law in this library. The reply names a page you open here.",
    theirsLine: "A general chat for many subjects. It does not open a page in this library.",
  },
  tableTitle: "Side by side",
  rows: [
    {
      feature: "What it is for",
      ours: { mark: "yes", note: "Pakistani statutes and judgments in this library" },
      theirs: { mark: "partly", note: "A general chat. It can mention law among many other subjects" },
    },
    {
      feature: "Names a section you open here",
      ours: { mark: "yes", note: "The reply names the Act, section or judgment, and that page opens here" },
      theirs: { mark: "no", note: "It does not open a statute page in this library" },
    },
    {
      feature: "Read the Act on this site",
      ours: { mark: "yes", note: "Opening an Act or a judgment is free" },
      theirs: { mark: "no", note: "The statute text you want is the library page on this site" },
    },
    {
      feature: "Check the wording",
      ours: { mark: "yes", note: "The reply is tied to a page you can open, including the Constitution when that is the source" },
      theirs: { mark: "partly", note: "It can mention Pakistani law. Open the section here and read it" },
    },
    { feature: "Book a lawyer", ours: { mark: "yes", note: "From the lawyers page, with the section you read" }, theirs: { mark: "no", note: "Booking a lawyer is on this site" } },
    { feature: "Advice on your own case", ours: { mark: "no", note: "A lawyer advises on your facts" }, theirs: { mark: "no", note: "A general chat is not advice on your case" } },
  ],
  verdictTitle: "Which one should you open?",
  pickOurs: { title: "Use QanoonMate when", points: ["Your question is about Pakistani law", "You want the statute or judgment on its own page", "You may take that section to a lawyer"] },
  pickTheirs: { title: "Use ChatGPT when", points: ["Your question is not about Pakistani law", "You want a general chat across many subjects", "You are not opening a statute page in this library"] },
  verdictImage: { src: assetUrl("home/features-ask.webp"), alt: "An illustrated phone with a question, a green reply, a law book and a small set of scales" },
  cta: { label: "Ask a legal question", href: ASK_HREF },
  faqTitle: "Questions about QanoonMate and ChatGPT",
  faqs: [
    { question: "Is ChatGPT a Pakistani statute library?", answer: "ChatGPT is a general chat. QanoonMate names a statute or judgment in this library, and you open that page here." },
    { question: "Can ChatGPT mention Pakistani law?", answer: "Yes. When you want the section itself, open it in this library and read the wording." },
    { question: "What is different about the reply here?", answer: "It names a page on this site. You open that page and read the statute or the judgment." },
    { question: "Is reading an Act free?", answer: "Yes. A credit is used when the AI writes an answer, a summary or a draft." },
    { question: "Is this legal advice?", answer: "No. The chat names a source. A lawyer advises on your own case." },
    { question: "Do you quote tax rates?", answer: "No. Rates sit in the Schedules and change with the Finance Act. Read the current Schedule with the section." },
  ],
};
