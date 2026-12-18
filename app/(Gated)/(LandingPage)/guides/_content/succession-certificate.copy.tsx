import type { GuideContent } from "./guides.types";
import { assetUrl } from "@/lib/assets";

export const SUCCESSION_CERTIFICATE_GUIDE: GuideContent = {
  slug: "succession-certificate",
  seo: {
    title: "Succession certificate in Pakistan",
    description: "How a succession certificate and a letter of administration are issued, when NADRA can grant them, and when the heirs still go to a civil court.",
  },
  hero: {
    crumb: "Succession certificate",
    title: "Succession certificate in Pakistan",
    lead: "A succession certificate lets the heirs collect the debts and securities of someone who has died. A letter of administration is the paper for immovable property. NADRA can issue both where a provincial law says so.",
    image: { src: assetUrl("home/library-templates.webp"), alt: "Illustrated letters and a certificate held with green paper clips" },
    facts: [
      { label: "Court route", value: "Succession Act 1925" },
      { label: "Punjab NADRA route", value: "Letters of Administration and Succession Certificates Act 2021" },
      { label: "Heirs taken from", value: "The family registration certificate" },
    ],
  },
  stepsTitle: "How heirs get the certificate",
  steps: [
    {
      title: "List the assets",
      body: "Separate movable property from immovable property. Bank accounts, prize bonds, National Savings and shares are movable. A house, a plot or agricultural land is immovable. The paper you need follows that split.",
    },
    {
      title: "See whether NADRA can hear it",
      body: "In Punjab, the Punjab Letters of Administration and Succession Certificates Act 2021 lets NADRA issue a succession certificate for movable property and a letter of administration for immovable property, using the family registration certificate. Other provinces have their own laws that also mandate NADRA. Start with the succession office for the province where the asset sits.",
    },
    {
      title: "Apply with every heir",
      body: "The application asks for the death certificate, the heirs' CNICs, and the details of each asset. NADRA checks the heirs against the family registration certificate. Each heir is asked to verify, usually by biometric, so one person cannot collect the estate in secret.",
    },
    {
      title: "If the heirs disagree, go to court",
      body: "The Punjab Act tells NADRA to decline the application where there is a factual controversy. That includes an objection by an heir, a dispute about who the heirs are, and a case where an heir is a minor. Those applications are filed again before the court under the Succession Act 1925.",
    },
    {
      title: "Take the certificate to the bank or the land office",
      body: "A bank, a National Savings centre or a company asks for the succession certificate before it releases a movable asset. The land registry asks for the letter of administration before it acts on immovable property. The certificate names the heirs. It does not rewrite their Islamic or personal-law shares.",
    },
  ],
  columnsTitle: "Which paper you need",
  columnsIntro: "The name on the paper follows the asset. Using the wrong one sends you back to the start of the queue.",
  columns: [
    { kicker: "Movable", label: "Succession certificate", why: "Debts and securities: bank balances, bonds, shares and similar claims." },
    { kicker: "Immovable", label: "Letter of administration", why: "Land and buildings. The Punjab Act uses this name for immovable property." },
    { kicker: "Dispute", label: "Civil court", why: "A quarrel among heirs, or a minor heir, is decided by the court, not by NADRA." },
    { kicker: "Shares", label: "A different question", why: "The certificate identifies the heirs. Their fractions come from the personal law that applies to the family." },
  ],
  checklistTitle: "Papers heirs are asked for",
  checklist: [
    "Death certificate of the deceased",
    "CNICs of the heirs, and the family registration certificate",
    "A list of bank accounts, bonds, shares or properties, with account or khasra numbers",
    "Where an heir has died too, that heir's own death certificate and heirs",
    "Any will, if one exists, so the office can see the one-third limit",
  ],
  related: [
    { label: "NADRA fee and full document list", href: "/blogs/succession-certificate-fee" },
    { label: "Inheritance in Pakistan", href: "/guides/inheritance" },
    { label: "Inheritance calculator", href: "/tools/inheritance-calculator" },
    { label: "Property transfer", href: "/guides/property-transfer" },
  ],
  faqTitle: "Questions about succession certificates",
  faqs: [
    {
      question: "Is a NADRA certificate the same as a court certificate?",
      answer:
        "Both name the heirs so an asset can be released. NADRA issues them under a provincial law, such as the Punjab Act of 2021, after a summary check against the family registration certificate. The civil court issues them under the Succession Act 1925, and that is the route when the heirs dispute the claim or an heir is a minor.",
    },
    {
      question: "Does the certificate divide the house into shares?",
      answer:
        "It authorises the heirs to deal with the asset. The size of each heir's share is a question of the personal law that applies, for many Muslim families the Quranic shares. Use the inheritance guide and, if the family is simple enough, the inheritance calculator, then have a lawyer read the result against the actual family.",
    },
    {
      question: "Can one heir apply alone?",
      answer:
        "The process is built so every heir is identified and asked to verify. An office will not treat one signature as the consent of the others. If an heir refuses or cannot be found, expect the matter to leave NADRA and go to court.",
    },
    {
      question: "Which office do I start at?",
      answer:
        "Start with NADRA's succession facilitation office for the province of the asset, if that province has given NADRA this work. If the office declines because of a dispute or a minor, file in the civil court that the Succession Act points you to.",
    },
  ],
};
