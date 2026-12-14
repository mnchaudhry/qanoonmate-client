import type { GuideContent } from "./guides.types";
import { assetUrl } from "@/lib/assets";

export const E_STAMP_GUIDE: GuideContent = {
  slug: "e-stamp-paper",
  seo: {
    title: "E-stamp paper in Pakistan",
    description: "How e-stamp paper works, why stamp duty depends on the province and the document, and what the Stamp Act says about an unstamped instrument.",
  },
  hero: {
    crumb: "E-stamp paper",
    title: "E-stamp paper in Pakistan",
    lead: "E-stamp paper is a computerised stamp certificate. It pays the stamp duty on a document. Each province runs its own system, and the duty depends on the kind of document.",
    image: { src: assetUrl("home/features-drafting.webp"), alt: "A laptop, an agreement on stamp paper, a rubber stamp and green sticky notes" },
    facts: [
      { label: "Law", value: "Stamp Act 1899" },
      { label: "Set by", value: "The province where the document is used" },
      { label: "Used for", value: "Deeds, agreements, affidavits and leases" },
    ],
  },
  stepsTitle: "How to use e-stamp paper",
  steps: [
    {
      title: "Name the document",
      body: "Stamp duty follows the instrument. A sale deed, a lease, an affidavit and a simple agreement are charged differently. Write down what the document is before you buy a certificate, so you ask for the right duty.",
    },
    {
      title: "Check the provincial rate",
      body: "Punjab, Sindh, Khyber Pakhtunkhwa and Balochistan each notify their own stamp duties. There is no single national price. The rate is on the provincial e-stamping portal or at the stamp office for that province.",
    },
    {
      title: "Buy the certificate",
      body: "Buy the e-stamp through the provincial portal, a designated bank branch, or a stamp vendor the province still authorises. The certificate carries a serial number and the name of the person who asked for it.",
    },
    {
      title: "Use it for that document only",
      body: "The certificate belongs to the document described on it. Attach it to the deed or print the deed on the terms the province requires. A certificate bought for an affidavit is the wrong paper for a sale deed.",
    },
    {
      title: "Keep the serial number",
      body: "Keep a copy of the certificate and its serial number with the signed deed. The sub-registrar and a court can ask for that number when the document is registered or produced.",
    },
  ],
  columnsTitle: "What the stamp does",
  columnsIntro: "The certificate is proof that duty was paid. It does not, by itself, transfer a house or prove a marriage.",
  columns: [
    { kicker: "Duty", label: "The tax on the document", why: "The amount follows the province and the kind of instrument." },
    { kicker: "Section 35", label: "An unstamped document in court", why: "A document that should be stamped can be kept out of evidence until the duty and any penalty are paid." },
    { kicker: "Serial", label: "The certificate number", why: "That number is how the stamp office traces the payment." },
    { kicker: "Registration", label: "A separate step", why: "A sale of immovable property is also registered under the Registration Act 1908. Stamp duty and registration are two steps." },
  ],
  checklistTitle: "Before you pay",
  checklist: [
    "The kind of document you are signing",
    "The province where it will be used",
    "The names of the parties, as they appear on their CNICs",
    "The value or the rent, if the duty depends on it",
    "A copy of the draft, so the description on the certificate matches the deed",
  ],
  related: [
    { label: "Property transfer", href: "/guides/property-transfer" },
    { label: "Register a company", href: "/guides/company-registration" },
    { label: "Contract Act 1872", href: "/acts/contract-act-1872" },
  ],
  faqTitle: "Questions about e-stamp paper",
  faqs: [
    {
      question: "Is there one e-stamp portal for all of Pakistan?",
      answer:
        "No. Stamp duty is provincial. Punjab, Sindh, Khyber Pakhtunkhwa and Balochistan each publish their own rates and their own way to buy a certificate. Use the system for the province where the document will be signed or registered.",
    },
    {
      question: "What happens if a document has no stamp?",
      answer:
        "Section 35 of the Stamp Act 1899 deals with instruments that are not duly stamped. A court can refuse to act on the document until the duty, and a penalty where the Act allows it, has been paid. Buy the right certificate before you rely on the paper.",
    },
    {
      question: "Does e-stamp paper transfer ownership of a plot?",
      answer:
        "The stamp pays the duty. Ownership of immovable property passes under a sale deed that is then registered with the sub-registrar. After registration, the revenue office updates the mutation in the land record.",
    },
    {
      question: "Can I reuse a spare e-stamp certificate?",
      answer:
        "The certificate describes a person and a purpose. Use it for that document. If the deal falls through, ask the stamp office about a refund or a revalidation. Rules for refunds differ by province.",
    },
  ],
};
