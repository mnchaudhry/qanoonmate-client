import type { CompareContent } from "./compare.types";
import { assetUrl } from "@/lib/assets";

const ASK_HREF = "/chat";

export const PAKISTAN_LAW_BOT_COMPARE: CompareContent = {
  slug: "pakistan-law-bot",
  competitor: "Pakistan Law Bot",
  seo: {
    title: "QanoonMate compared with Pakistan Law Bot",
    description: "QanoonMate compared with Pakistan Law Bot: the reply names a statute or judgment you can open here. Reading that page is free.",
  },
  hero: {
    crumb: "QanoonMate vs Pakistan Law Bot",
    title: "QanoonMate compared with Pakistan Law Bot",
    lead: "QanoonMate compared with Pakistan Law Bot is about a reply that names a page in this library, which you then open and read.",
    oursLine: "An answer names a statute or judgment in this library, and you open that page.",
    theirsLine: "Pakistan Law Bot is a separate product. This page does not list its features or its price.",
  },
  tableTitle: "Side by side",
  rows: [
    { feature: "What this page covers", ours: { mark: "yes", note: "What you can do on QanoonMate" }, theirs: { mark: "partly", note: "Pakistan Law Bot's own site describes Pakistan Law Bot" } },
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
  pickTheirs: {
    title: "Open Pakistan Law Bot when",
    points: ["You want Pakistan Law Bot's own account of its product", "You searched for their name", "You are not looking for a page in this library"],
  },
  verdictImage: { src: assetUrl("home/features-library.webp"), alt: "A woman in a library reading on a tablet, law books on the shelves behind her" },
  cta: { label: "Ask a legal question", href: ASK_HREF },
  faqTitle: "Questions about QanoonMate and Pakistan Law Bot",
  faqs: [
    { question: "Does this page review Pakistan Law Bot?", answer: "No. Pakistan Law Bot's site speaks for Pakistan Law Bot. This page says what you can do on QanoonMate." },
    { question: "What does a QanoonMate answer include?", answer: "An FIR belongs in the Code of Criminal Procedure. A civil suit belongs in the Code of Civil Procedure." },
    { question: "Why mention Pakistan Law Bot?", answer: "People looking at Pakistan Law Bot sometimes want a plain account of what QanoonMate does." },
    { question: "Is reading an Act free?", answer: "Yes. A credit is used when the AI writes an answer, a summary or a draft." },
    { question: "Is this legal advice?", answer: "No. The chat names a source. A lawyer advises on your own case." },
    { question: "Do you quote tax rates?", answer: "No. Rates sit in the Schedules and change with the Finance Act. Read the current Schedule with the section." },
  ],
};
