import { SITE_HREFS } from "../../_components/site-links/site-links.constants";
import type { UseCaseContent } from "./audience.types";
import { assetUrl } from "@/lib/assets";

const ASK_HREF = "/chat";

export const INDIVIDUALS_USE_CASE: UseCaseContent = {
  slug: "individuals",
  seo: {
    title: "QanoonMate for families and individuals",
    description: "Families ask about a cheque, rent, a nikah or a police matter. The reply names the section, and you read it. Your own case needs a lawyer.",
  },
  hero: {
    crumb: "Families",
    eyebrow: "For families",
    title: "QanoonMate for families and individuals",
    lead: "QanoonMate for families names the section behind a cheque, a rent dispute, a nikah or a police matter, so you can read that section.",
    primary: { label: "Ask a legal question", href: ASK_HREF },
    secondary: { label: "Find a lawyer", href: SITE_HREFS.lawyers },
    image: { src: assetUrl("home/use-individuals.webp"), alt: "A father and his daughter going through property papers at home" },
    badge: { label: "A cheque that bounced", value: "Section 489-F, Pakistan Penal Code" },
  },
  tasksTitle: "A cheque, rent, a nikah, or the police",
  tasks: [
    {
      title: "A cheque that bounced",
      body: "Ask what the law says. The reply names Pakistan Penal Code section 489-F when that is the section. Open it and read the wording. The punishment shown is the maximum. The court decides the sentence.",
      link: { label: "Open the Penal Code", href: SITE_HREFS.ppc },
      image: { src: assetUrl("home/blog-fir.webp"), alt: "A police station desk at night, a register open and a paper being handed over" },
    },
    {
      title: "A visit to a police station",
      body: "An FIR is covered by the Code of Criminal Procedure. Bail and the procedure after arrest sit in that Code as well. Read the section. For your own case, book a lawyer.",
      link: { label: "Open the Code of Criminal Procedure", href: SITE_HREFS.crpc },
      image: { src: assetUrl("home/cta-court.webp"), alt: "Lawyers walking up the marble steps of a high court in the morning" },
    },
    {
      title: "Rent, property and family papers",
      body: "A rent dispute can raise the contract and the tenancy paper. A draft is something you read before you sign. Inheritance questions start from the statute. A family settlement still needs advice on your own heirs.",
      link: { label: "Open drafting", href: SITE_HREFS.legalDrafting },
      image: { src: assetUrl("home/features-drafting.webp"), alt: "A laptop, an agreement on stamp paper, a rubber stamp and green sticky notes" },
    },
    {
      title: "Take the named section to a lawyer",
      body: "When the question is about your own case, the next step is a lawyer. Take the reply and the section it named. The advice on your facts is theirs.",
      link: { label: "Find a lawyer", href: SITE_HREFS.lawyers },
      image: { src: assetUrl("home/features-lawyers.webp"), alt: "An advocate in a black coat talking with a client across a desk, a green plant by the window" },
    },
  ],
  join: {
    eyebrow: "Your own case",
    title: "Ask in plain words, then read the section",
    body: "This is not legal advice on your case. When the question is about your own facts, book a lawyer and take the named section with you. Reading that section is free.",
    points: ["Ask about a cheque, the landlord, a nikah, or a police station.", "Open the section the reply names.", "Book a lawyer and take that section to the meeting."],
    cta: { label: "Ask a legal question", href: ASK_HREF },
    image: { src: assetUrl("home/library-acts.webp"), alt: "White shelves of green statute volumes beside an open book with a green ribbon" },
  },
  faqTitle: "Questions from families",
  faqs: [
    { question: "Is this legal advice on my case?", answer: "No. It explains the section it names. Advice on your facts comes from a lawyer you book." },
    { question: "Do I pay to read the section?", answer: "No. Reading a statute is free. A credit pays for the AI answer." },
    { question: "Can it tell me if I should file a case?", answer: "No. It shows what the section says. A lawyer can advise on filing." },
    { question: "What if the police have asked me to come in?", answer: "Read the Code of Criminal Procedure section the reply names, and book a lawyer for your own matter." },
    { question: "Can I ask in ordinary words?", answer: "Yes. You do not need the name of an Act to start." },
    { question: "Will it draft a paper for me?", answer: "A draft follows the usual format. Read it before you sign it. It is not advice on your facts." },
  ],
};
