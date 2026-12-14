import { SITE_HREFS } from "../../_components/site-links/site-links.constants";
import type { UseCaseContent } from "./audience.types";
import { assetUrl } from "@/lib/assets";

const ASK_HREF = "/chat";

export const BUSINESSES_USE_CASE: UseCaseContent = {
  slug: "businesses",
  seo: {
    title: "QanoonMate for businesses in Pakistan",
    description: "Businesses ask what the Contract Act, the Companies Act or the Income Tax Ordinance says, then read that section. Reading it is free.",
  },
  hero: {
    crumb: "Businesses",
    eyebrow: "For businesses",
    title: "QanoonMate for businesses in Pakistan",
    lead: "QanoonMate for businesses names the contract, company or tax section behind a paper, so you can open that section and read it.",
    primary: { label: "Ask a legal question", href: ASK_HREF },
    secondary: { label: "Read the Contract Act", href: SITE_HREFS.contractAct },
    image: { src: assetUrl("home/use-business.webp"), alt: "A business owner reading a contract in her office" },
    badge: { label: "For a missed contract date", value: "Contract Act, 1872" },
  },
  tasksTitle: "A contract, a company, or a tax section",
  tasks: [
    {
      title: "Read the Contract Act before you sign",
      body: "Ask what makes an agreement a contract, or what follows a breach. Chapter VII of that Act was repealed by the Sale of Goods Act, and Chapter XI by the Partnership Act, so read the chapter that is still in force.",
      link: { label: "Open the Contract Act", href: SITE_HREFS.contractAct },
      image: { src: assetUrl("home/features-drafting.webp"), alt: "A laptop, an agreement on stamp paper, a rubber stamp and green sticky notes" },
    },
    {
      title: "Company questions go to the Companies Act",
      body: "Registration, the memorandum, and a shareholder dispute sit in the Companies Act, 2017. Open the section the reply names and read who it binds. The regulator named in the Act is the SECP.",
      link: { label: "Open the Companies Act", href: SITE_HREFS.companiesAct },
      image: { src: assetUrl("home/library-templates.webp"), alt: "Illustrated letters and a certificate held with green paper clips" },
    },
    {
      title: "Tax questions name the Ordinance, not a rate",
      body: "A question about salary, a return, or tax withheld from a payment belongs in the Income Tax Ordinance, 2001. The rate is in the Schedule and changes with the Finance Act, so read the current Schedule with the section.",
      link: { label: "Open the Income Tax Ordinance", href: SITE_HREFS.incomeTaxOrdinance },
      image: { src: assetUrl("home/library-acts.webp"), alt: "White shelves of green statute volumes beside an open book with a green ribbon" },
    },
    {
      title: "A draft is a starting paper",
      body: "A rent agreement, an affidavit or a notice can be filled in the drafting tool. Read the draft before you sign it or send it. It is not a document a court has accepted, and it is not advice on your deal.",
      link: { label: "Open legal drafting", href: SITE_HREFS.legalDrafting },
      image: { src: assetUrl("home/blog-gratuity.webp"), alt: "A factory worker shaking hands with a woman who is handing him an envelope" },
    },
  ],
  join: {
    eyebrow: "The paper in front of you",
    title: "Ask what the Act says, then read it before you sign",
    body: "The rate of tax changes with the Finance Act. Read the current Schedule with the section. This is not advice on your own deal. Reading the Act is free.",
    points: [
      "Ask about the contract, the company form, or the tax notice.",
      "Open the Act it names. For tax, read the current Schedule as well.",
      "Sign only after you have read it. Your own deal may need a lawyer.",
    ],
    cta: { label: "Ask a legal question", href: ASK_HREF },
    image: { src: assetUrl("home/cta-court.webp"), alt: "Lawyers walking up the marble steps of a high court in the morning" },
  },
  faqTitle: "Questions from businesses",
  faqs: [
    { question: "Will it tell me whether to sign?", answer: "No. It names the section. You read that section, and a lawyer can advise on your deal." },
    { question: "Does it quote income tax rates?", answer: "No. Rates sit in the Schedules and change with the Finance Act. Read the current Schedule with the section." },
    { question: "Which Act covers a private company?", answer: "The Companies Act, 2017. Ask the question, then open the section the reply names." },
    { question: "Is a generated rent agreement ready to sign?", answer: "Read it first. It follows the usual format. It is not advice on your tenancy." },
    { question: "Is reading the Contract Act free?", answer: "Yes. A credit is used when the AI writes an answer or a draft." },
    { question: "What if the other party is already in breach?", answer: "Ask which Contract Act sections cover breach, read them, and book a lawyer if the dispute is yours." },
  ],
};
