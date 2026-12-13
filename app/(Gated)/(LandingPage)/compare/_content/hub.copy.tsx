import { SITE_HREFS } from "../../_components/site-links/site-links.constants";
import type { CompareHubContent } from "./compare.types";

export const COMPARE_HUB: CompareHubContent = {
  seo: { title: "Compare QanoonMate with other legal tools", description: "See what QanoonMate does if you are also looking at DigiLawyer, Pakistan Law Site, Pakistan Law Bot, QanoonAI or ChatGPT." },
  title: "Compare QanoonMate with other legal tools",
  lead: "Compare QanoonMate with other legal tools by what this site does: an answer names a Pakistani statute or judgment, and you open that page.",
  cardsTitle: "Each page says what QanoonMate does",
  cards: [
    { title: "DigiLawyer", body: "Ask in plain words, then read the statute the reply names. DigiLawyer's site speaks for DigiLawyer.", href: SITE_HREFS.vsDigilawyer },
    { title: "Pakistan Law Site", body: "The Penal Code, the Codes, the Constitution and the other Acts each open as their own page.", href: SITE_HREFS.vsPakistanLawSite },
    { title: "Pakistan Law Bot", body: "The reply names a page in this library. An FIR and a civil suit name different Codes.", href: SITE_HREFS.vsPakistanLawBot },
    { title: "QanoonAI", body: "What you can check here is the answer that names a section, and the section you then open.", href: SITE_HREFS.vsQanoonai },
    { title: "ChatGPT", body: "ChatGPT is a general chat. A reply here names a statute or judgment you open on this site.", href: SITE_HREFS.vsChatgpt },
  ],
  faqTitle: "Questions about these comparisons",
  faqs: [
    { question: "Do these pages review the other product?", answer: "No. They explain what QanoonMate does. The other product's site speaks for itself." },
    { question: "Why is the other product's name on the page?", answer: "So you can find this explanation after you have been looking at that product." },
    { question: "Is the law free to read here?", answer: "Yes. A credit pays for the AI answer, summary or draft." },
    { question: "Is this legal advice?", answer: "No. The chat names a source. A lawyer advises on your own case." },
    { question: "Does QanoonMate quote income tax rates?", answer: "No. Read the current Schedule with the section. Rates change with the Finance Act." },
    { question: "Where do I ask?", answer: "Open the chat, type the question, and then open the statute or judgment the reply names." },
  ],
};
