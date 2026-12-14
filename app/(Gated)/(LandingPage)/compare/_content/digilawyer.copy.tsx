import type { CompareContent } from "./compare.types";
import { assetUrl } from "@/lib/assets";

const ASK_HREF = "/chat";

export const DIGILAWYER_COMPARE: CompareContent = {
  slug: "digilawyer",
  competitor: "DigiLawyer",
  seo: {
    title: "QanoonMate compared with DigiLawyer",
    description: "QanoonMate compared with DigiLawyer: ask here and open the Pakistani statute or judgment the answer names. Reading that page is free.",
  },
  hero: {
    crumb: "QanoonMate vs DigiLawyer",
    title: "QanoonMate compared with DigiLawyer",
    lead: "QanoonMate compared with DigiLawyer starts from what you can do here: ask, then open the statute or judgment the answer names.",
    oursLine: "An answer names a statute or judgment in this library, and you open that page.",
    theirsLine: "DigiLawyer is a separate product. This page does not list its features or its price.",
  },
  tableTitle: "Side by side",
  rows: [
    { feature: "What this page covers", ours: { mark: "yes", note: "What you can do on QanoonMate" }, theirs: { mark: "partly", note: "DigiLawyer's own site describes DigiLawyer" } },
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
  pickTheirs: { title: "Open DigiLawyer when", points: ["You want DigiLawyer's own account of its product", "You searched for their name", "You are not looking for a page in this library"] },
  verdictImage: { src: assetUrl("home/library-acts.webp"), alt: "White shelves of green statute volumes beside an open book with a green ribbon" },
  cta: { label: "Ask a legal question", href: ASK_HREF },
  faqTitle: "Questions about QanoonMate and DigiLawyer",
  faqs: [
    { question: "Does this page review DigiLawyer?", answer: "No. DigiLawyer's site speaks for DigiLawyer. This page says what you can do on QanoonMate." },
    { question: "What does a QanoonMate answer include?", answer: "A cheque question often names section 489-F. Open that section and read the wording." },
    { question: "Why mention DigiLawyer?", answer: "People looking at DigiLawyer sometimes want a plain account of what QanoonMate does." },
    { question: "Is reading an Act free?", answer: "Yes. A credit is used when the AI writes an answer, a summary or a draft." },
    { question: "Is this legal advice?", answer: "No. The chat names a source. A lawyer advises on your own case." },
    { question: "Do you quote tax rates?", answer: "No. Rates sit in the Schedules and change with the Finance Act. Read the current Schedule with the section." },
  ],
};
