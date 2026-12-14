import type { CompareContent } from "./compare.types";
import { assetUrl } from "@/lib/assets";

const ASK_HREF = "/chat";

export const QANOONAI_COMPARE: CompareContent = {
  slug: "qanoonai",
  competitor: "QanoonAI",
  seo: {
    title: "QanoonMate compared with QanoonAI",
    description: "QanoonMate compared with QanoonAI: an answer names a statute or judgment in this library, and you read that page. Reading is free.",
  },
  hero: {
    crumb: "QanoonMate vs QanoonAI",
    title: "QanoonMate compared with QanoonAI",
    lead: "QanoonMate compared with QanoonAI shows the part you can check here: a named statute or judgment, on its own page.",
    oursLine: "An answer names a statute or judgment in this library, and you open that page.",
    theirsLine: "QanoonAI is a separate product. This page does not list its features or its price.",
  },
  tableTitle: "Side by side",
  rows: [
    { feature: "What this page covers", ours: { mark: "yes", note: "What you can do on QanoonMate" }, theirs: { mark: "partly", note: "QanoonAI's own site describes QanoonAI" } },
    {
      feature: "Names a section you open here",
      ours: { mark: "yes", note: "The reply names the Act, section or judgment" },
      theirs: { mark: "partly", note: "This page does not review their answers" },
    },
    { feature: "Read the Act on this site", ours: { mark: "yes", note: "Opening an Act or a judgment is free" }, theirs: { mark: "no", note: "That reading is a page in this library" } },
    {
      feature: "A credit pays for the answer",
      ours: { mark: "yes", note: "Reading the statute does not use a credit" },
      theirs: { mark: "partly", note: "Their price is on their site. This page does not quote it" },
    },
    { feature: "Book a lawyer", ours: { mark: "yes", note: "From the lawyers page, with the section you read" }, theirs: { mark: "no", note: "Booking a lawyer here is on this site" } },
    { feature: "Advice on your own case", ours: { mark: "no", note: "A lawyer advises on your facts" }, theirs: { mark: "no", note: "This page does not treat their product as advice on your case" } },
  ],
  verdictTitle: "Which page should you open?",
  pickOurs: { title: "Use QanoonMate when", points: ["You want a statute or judgment named", "You want to open that page and read it", "You may take that section to a lawyer"] },
  pickTheirs: { title: "Open QanoonAI when", points: ["You want QanoonAI's own account of its product", "You searched for their name", "You are not looking for a page in this library"] },
  verdictImage: { src: assetUrl("home/library-dict.webp"), alt: "An open book with a green highlighter resting on a marked line" },
  cta: { label: "Ask a legal question", href: ASK_HREF },
  faqTitle: "Questions about QanoonMate and QanoonAI",
  faqs: [
    { question: "Does this page review QanoonAI?", answer: "No. QanoonAI's site speaks for QanoonAI. This page says what you can do on QanoonMate." },
    { question: "What does a QanoonMate answer include?", answer: "Ask, then open the Contract Act, the Companies Act, or whichever Act the reply named." },
    { question: "Why mention QanoonAI?", answer: "People looking at QanoonAI sometimes want a plain account of what QanoonMate does." },
    { question: "Is reading an Act free?", answer: "Yes. A credit is used when the AI writes an answer, a summary or a draft." },
    { question: "Is this legal advice?", answer: "No. The chat names a source. A lawyer advises on your own case." },
    { question: "Do you quote tax rates?", answer: "No. Rates sit in the Schedules and change with the Finance Act. Read the current Schedule with the section." },
  ],
};
