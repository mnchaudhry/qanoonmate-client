import type { GuideContent } from "./guides.types";
import { assetUrl } from "@/lib/assets";

export const COMPANY_REGISTRATION_GUIDE: GuideContent = {
  slug: "company-registration",
  seo: { title: "Register a company in Pakistan", description: "How SECP incorporation works under the Companies Act 2017, from the company name to the first National Tax Number." },
  hero: {
    crumb: "Company registration",
    title: "Register a company in Pakistan",
    lead: "A company is incorporated with the Securities and Exchange Commission of Pakistan under the Companies Act 2017. The name, the subscribers and the registered office come first. Tax registration comes after.",
    image: { src: assetUrl("home/use-business.webp"), alt: "A business owner reading a contract in her office" },
    facts: [
      { label: "Law", value: "Companies Act 2017" },
      { label: "Office", value: "SECP" },
      { label: "After incorporation", value: "FBR registration for the company" },
    ],
  },
  stepsTitle: "How incorporation proceeds",
  steps: [
    {
      title: "Choose the kind of company",
      body: "A private company, a single-member company and a public company are different vehicles under the Companies Act 2017. Most small businesses incorporate a private company limited by shares. A single-member company has one subscriber. Pick the kind that matches who will own it.",
    },
    {
      title: "Reserve the name",
      body: "Apply to SECP to reserve the name. The name has to be available, and it has to meet the Act's rules on words that need permission. A reserved name is held for the period SECP states. It is not the certificate of incorporation.",
    },
    {
      title: "Prepare the constitutional documents",
      body: "The subscribers sign the memorandum and the articles, or adopt the specimen articles the Commission provides. The documents name the objects or the business, the capital, the registered office, and the first directors. The subscribers' particulars have to match their CNICs.",
    },
    {
      title: "File for incorporation",
      body: "File the application with SECP and pay the fee on the Commission's schedule. SECP examines the papers. When they are in order it issues the certificate of incorporation. That certificate is the company's birth. The fee changes when the schedule changes, so read the current schedule rather than a blog's old figure.",
    },
    {
      title: "Register for tax and, if you hire, for labour",
      body: "The company then registers with FBR for its National Tax Number. If it will charge sales tax, that is a further registration. Hiring staff brings the provincial labour and social-security registrations for the province of the workplace. Those are separate from the SECP certificate.",
    },
  ],
  columnsTitle: "Three documents people mix up",
  columnsIntro: "Incorporation is one event. Banks, FBR and the labour department each ask for a different paper afterwards.",
  columns: [
    { kicker: "Certificate", label: "Incorporation", why: "SECP's certificate is the proof the company exists." },
    { kicker: "NTN", label: "The company's tax number", why: "FBR issues it to the company. It is not a director's CNIC." },
    { kicker: "Articles", label: "How the company is run", why: "Shares, directors and meetings follow the articles and the Act." },
    { kicker: "Office", label: "The registered office", why: "Official letters go there. Changing it is a filing, not a silent move." },
  ],
  checklistTitle: "What the subscribers gather",
  checklist: [
    "CNICs of every subscriber and the first directors",
    "Three name options, in case the first is taken",
    "The registered office address, with permission to use it",
    "The share capital and how many shares each subscriber takes",
    "The SECP fee schedule that is current on the day you file",
  ],
  related: [
    { label: "Companies Act 2017", href: "/acts/companies-act-2017" },
    { label: "NTN registration", href: "/guides/ntn-registration" },
    { label: "E-stamp paper", href: "/guides/e-stamp-paper" },
  ],
  faqTitle: "Questions about company registration",
  faqs: [
    {
      question: "Can one person register a company?",
      answer:
        "Yes. A single-member company under the Companies Act 2017 has one subscriber. A private company limited by shares is the usual choice when two or more people will own it. The Act sets the rules for each kind.",
    },
    {
      question: "Does the SECP certificate give me a tax number?",
      answer: "The certificate incorporates the company. The company still registers with FBR for its National Tax Number. A director's personal CNIC remains that person's own tax registration.",
    },
    {
      question: "How much does incorporation cost?",
      answer: "SECP publishes a fee schedule, and it depends on the capital and the kind of company. Read the schedule on the day you file. A figure copied from an old article will be the wrong fee.",
    },
    {
      question: "Do I need a company to start trading?",
      answer:
        "A sole proprietor can trade in their own name and register as an individual with FBR. A company is a separate person, with limited liability on the terms of the Act, and with its own filings. Choose it when you want that separation.",
    },
  ],
};
