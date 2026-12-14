import { assetUrl } from "@/lib/assets";
export const ABOUT_COPY = {
  seo: {
    title: "About QanoonMate: Pakistani law in plain words",
    description: "QanoonMate helps people in Pakistan find the law, read it in plain words and reach a verified lawyer. Learn what we build and how we work.",
  },
  hero: {
    crumb: "About",
    title: "We make Pakistani law easier to find and understand",
    lead: "Most people only meet the law when something has gone wrong. QanoonMate helps them find the section that applies, read it in plain words and reach a lawyer when they need one.",
    image: { src: assetUrl("home/features-library.webp"), alt: "Law books and a phone showing a legal answer on a desk" },
  },
  whatTitle: "What QanoonMate does",
  what: [
    { title: "A free law library", body: "Acts, case laws, a legal dictionary and step-by-step guides, free to read.", href: "/acts" },
    { title: "Legal AI chat", body: "Ask in plain words and get an answer that names the Act and section it used.", href: "/features/legal-ai-chat" },
    { title: "Summaries and drafts", body: "Get a long judgment or contract down to one page, or start a document from your details.", href: "/features/document-summarizer" },
    { title: "Verified lawyers", body: "Book a lawyer by the hour or for a fixed price, by chat, call or video.", href: "/lawyers" },
  ],
  howTitle: "How we work",
  how: [
    { title: "Show the source", body: "Every answer names the law it relies on, so you can read it yourself." },
    { title: "Write plainly", body: "Legal terms are explained the first time they appear, in words anyone can follow." },
    { title: "Know the limits", body: "QanoonMate gives legal information, not advice on your case. For that, we point you to a lawyer." },
  ],
  closing: { title: "Have a question for us?", body: "Write to the team about your account, partnerships or joining as a lawyer.", primary: { label: "Contact us", href: "/contact" }, secondary: { label: "Ask a legal question", href: "/chat" } },
};
