import { SITE_HREFS } from "../../_components/site-links/site-links.constants";
import type { UseCaseHubContent } from "./audience.types";
import { assetUrl } from "@/lib/assets";

const ASK_HREF = "/chat";

export const USE_CASES_HUB: UseCaseHubContent = {
  seo: {
    title: "Lawyers, students, businesses and families",
    description: "QanoonMate for lawyers, law students, businesses and families. Ask in plain words, then read the statute or judgment the answer names.",
  },
  eyebrow: "Use cases",
  title: "Lawyers, students, businesses and families",
  lead: "QanoonMate is for lawyers, law students, businesses and families who need a Pakistani statute or judgment named in plain words.",
  primary: { label: "Ask a legal question", href: ASK_HREF },
  secondary: { label: "Read the law", href: SITE_HREFS.acts },
  cardsTitle: "Pick the page that matches your work",
  cards: [
    {
      title: "Lawyers",
      body: "Ask for the section or the judgment, then open it and read it before you cite it.",
      href: SITE_HREFS.forLawyers,
      image: { src: assetUrl("home/use-lawyers.webp"), alt: "An advocate reviewing files on a laptop in a court bar room" },
    },
    {
      title: "Law students",
      body: "Ask which Act covers a class topic, then read that Act.",
      href: SITE_HREFS.forLawStudents,
      image: { src: assetUrl("home/use-students.webp"), alt: "Two law students studying together with law books and a laptop" },
    },
    {
      title: "Businesses",
      body: "Ask what a contract, tax notice or company rule says, then read that rule.",
      href: SITE_HREFS.forBusinesses,
      image: { src: assetUrl("home/use-business.webp"), alt: "A business owner reading a contract in her office" },
    },
    {
      title: "Families",
      body: "Ask about a cheque, a rent dispute or a police matter, then read the section.",
      href: SITE_HREFS.forIndividuals,
      image: { src: assetUrl("home/use-individuals.webp"), alt: "A father and his daughter going through property papers at home" },
    },
  ],
  faqTitle: "Questions about these pages",
  faqs: [
    { question: "Do these pages give legal advice?", answer: "No. They explain how to ask, and the chat names the statute or judgment. Advice on your own facts comes from a lawyer." },
    { question: "Is the law free to read?", answer: "Yes. Opening an Act or a judgment does not use a credit. A credit pays for the AI answer, summary or draft." },
    { question: "Which page should a lawyer open?", answer: "The lawyers page. Ask for the section before a hearing, then read that section before you cite it." },
    { question: "Which page should a student open?", answer: "The law students page. Ask which Act covers the topic, then read that Act." },
    { question: "Can a business ask about tax?", answer: "Yes. Ask what the Income Tax Ordinance says. The rate sits in the current Schedule, so read that Schedule with the section." },
    { question: "When should a family book a lawyer?", answer: "When the question is about their own case: a cheque, a case at a police station, or a court date." },
  ],
};
