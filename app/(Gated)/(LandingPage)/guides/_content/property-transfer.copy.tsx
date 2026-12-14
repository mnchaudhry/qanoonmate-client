import type { GuideContent } from "./guides.types";
import { assetUrl } from "@/lib/assets";

export const PROPERTY_TRANSFER_GUIDE: GuideContent = {
  slug: "property-transfer",
  seo: { title: "Property transfer in Pakistan", description: "How a sale of land is stamped, registered with the sub-registrar, and then entered as a mutation in the revenue record." },
  hero: {
    crumb: "Property transfer",
    title: "Property transfer in Pakistan",
    lead: "A sale of land is a registered deed. The mutation, or inteqal, is the later entry in the revenue record. People treat the mutation as the sale. The registered deed is the transfer between the buyer and the seller.",
    image: { src: assetUrl("home/library-acts.webp"), alt: "White shelves of green statute volumes beside an open book with a green ribbon" },
    facts: [
      { label: "Deed", value: "Registration Act 1908" },
      { label: "Duty", value: "Stamp Act 1899, at the provincial rate" },
      { label: "Revenue entry", value: "Mutation in the land record" },
    ],
  },
  stepsTitle: "How a sale is completed",
  steps: [
    {
      title: "Read the existing record",
      body: "Before any money moves, read the current fard or the register of rights for the khasra or the plot number. The seller's name, the area and any stay order or mortgage should match what you are being sold. A mutation in the seller's favour is part of that history. It is not a substitute for the deed you are about to sign.",
    },
    {
      title: "Agree the sale in writing",
      body: "The agreement names the parties as on their CNICs, the property, the price and the date of possession. An agreement to sell is a contract. The transfer of immovable property itself is completed by a registered instrument, which is the next step, not this one.",
    },
    {
      title: "Pay the stamp duty",
      body: "Stamp duty is provincial. Buy the e-stamp certificate, or the stamp the province still requires, for a sale deed of this value. The duty is not the same in Lahore and Karachi. The e-stamp guide covers how the certificate works.",
    },
    {
      title: "Register the deed",
      body: "Section 17 of the Registration Act 1908 requires instruments of gift or sale of immovable property to be registered. The parties appear before the sub-registrar, with photographs, CNICs and witnesses. The registered deed is the document a court and a later buyer will ask for.",
    },
    {
      title: "Enter the mutation",
      body: "After registration, the revenue office updates the record of rights. That entry is the mutation, called inteqal in everyday speech. It tells the revenue staff who is in the register. It follows the deed. It does not replace it. Ask for an updated fard once the mutation is sanctioned.",
    },
  ],
  columnsTitle: "Three records, three jobs",
  columnsIntro: "A transfer is finished only when all three exist and they name the same plot.",
  columns: [
    { kicker: "Agreement", label: "The promise to sell", why: "Price, property and parties. It is the contract, ahead of the deed." },
    { kicker: "Registry", label: "The registered sale deed", why: "The Registration Act instrument. This is the transfer between seller and buyer." },
    { kicker: "Inteqal", label: "The mutation", why: "The revenue entry that follows the deed. The register of rights is updated here." },
    { kicker: "Fard", label: "The extract you keep", why: "A current fard shows the register after the mutation is sanctioned." },
  ],
  checklistTitle: "What to take to the sub-registrar",
  checklist: [
    "CNICs and photographs of the seller and the buyer",
    "The draft sale deed and the e-stamp certificate",
    "The current fard, khasra or allotment papers",
    "Two witnesses, with their CNICs",
    "Any NOC the society or the authority has asked for in writing",
  ],
  related: [
    { label: "E-stamp paper", href: "/guides/e-stamp-paper" },
    { label: "Inheritance in Pakistan", href: "/guides/inheritance" },
    { label: "Contract Act 1872", href: "/acts/contract-act-1872" },
  ],
  faqTitle: "Questions about property transfer",
  faqs: [
    {
      question: "Is mutation the same as ownership?",
      answer:
        "Mutation is the entry in the revenue record after a transfer. The transfer of a sale is the registered deed. Keep both. A fard that still shows the old owner means the mutation has not been sanctioned yet, even if you hold a registered deed.",
    },
    {
      question: "Do I have to register a sale of a plot?",
      answer:
        "A sale of immovable property is registered under section 17 of the Registration Act 1908. An unregistered sale deed is the document people cannot produce when a dispute starts. Appear before the sub-registrar and take the registered copy.",
    },
    {
      question: "Who pays the stamp duty and the registration fee?",
      answer:
        "The duty and the fee are provincial, and the agreement can say which party hands over the money. The rates are on the provincial schedule for that year. Write the amount into the agreement only after you have read the current schedule.",
    },
    {
      question: "What is inteqal?",
      answer:
        "Inteqal is the Urdu word used for mutation, the change of the name in the land revenue record. You apply for it after the deed is registered, at the revenue office that keeps that mauza or the society office that keeps that register.",
    },
  ],
};
