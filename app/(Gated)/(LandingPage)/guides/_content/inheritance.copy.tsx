import type { GuideContent } from "./guides.types";
import { assetUrl } from "@/lib/assets";

export const INHERITANCE_GUIDE: GuideContent = {
  slug: "inheritance",
  seo: { title: "Inheritance law in Pakistan", description: "The order in which a Muslim estate is applied, how Sunni and Shia shares differ, and when the heirs need a succession certificate." },
  hero: {
    crumb: "Inheritance",
    title: "Inheritance law in Pakistan",
    lead: "A Muslim's estate pays the funeral and the debts first. A will can give away up to one third. What remains is shared under the personal law that applies to that family. Sunni and Shia heirs do not take the same fractions.",
    image: { src: assetUrl("home/cta-court.webp"), alt: "Lawyers walking up the marble steps of a high court in the morning" },
    facts: [
      { label: "Muslim estates", value: "Personal law of the school the family follows" },
      { label: "Will", value: "Up to one third, after debts" },
      { label: "Paper for banks", value: "Succession certificate" },
    ],
  },
  stepsTitle: "The order the estate is applied in",
  steps: [
    {
      title: "Take out funeral expenses and debts",
      body: "The estate pays reasonable funeral expenses and the debts of the person who died, before any heir takes a share. A calculator that starts from the gross bank balance, and ignores a loan, gives every heir too much.",
    },
    {
      title: "Apply a valid will, up to one third",
      body: "A Muslim will can dispose of up to one third of the estate that remains after debts. A gift in the will to an heir needs the other heirs' consent under the rule the courts apply. Anything above one third fails unless the heirs agree.",
    },
    {
      title: "Share the rest under the right school",
      body: "For a Sunni family that follows the Hanafi school, the common pattern in Pakistan, a spouse, parents and children take fixed shares and the residue goes to the residuaries, with a son taking twice a daughter's share of that residue. A Shia family follows a different scheme. Name the school before you divide.",
    },
    {
      title: "Use a certificate to collect the assets",
      body: "Banks and savings centres ask for a succession certificate. Land offices ask for a letter of administration. Those papers name the heirs so the asset can be released. They do not invent the fractions. The succession-certificate guide explains NADRA and the court.",
    },
    {
      title: "Then transfer each asset",
      body: "A house still needs the letter of administration and a mutation into the heirs' names. A plot in a society needs that society's transfer file. Each asset has its own office, even though the shares were decided once.",
    },
  ],
  columnsTitle: "Shares this page can state safely",
  columnsIntro: "These are the Hanafi starting points for a simple family. A sibling, a grandparent or a second wife changes the arithmetic, and a Shia estate is a different table.",
  columns: [
    {
      kicker: "Spouse",
      label: "Husband or one wife",
      why: "A husband takes one quarter if there is a child, and one half if there is none. One wife takes one eighth if there is a child, and one quarter if there is none.",
    },
    { kicker: "Parents", label: "Father and mother", why: "Where there is a child, each parent's fixed share is one sixth. The father can also take what remains when there is no son." },
    {
      kicker: "Children",
      label: "Sons and daughters",
      why: "Where there is a son, children share the residue, a son taking twice a daughter. Daughters alone take one half, or two thirds between them, and then the residue rules apply.",
    },
    { kicker: "Will", label: "The one-third cap", why: "Set this aside before the shares, and only if the will is valid." },
  ],
  checklistTitle: "What the family should list",
  checklist: [
    "A list of assets and of debts, with numbers",
    "The death certificate",
    "The family registration certificate, so every heir is named",
    "Whether the family follows Hanafi or Shia law",
    "Any will, and whether the heirs accept a gift in it to another heir",
  ],
  related: [
    { label: "NADRA succession certificate fee", href: "/blogs/succession-certificate-fee" },
    { label: "Inheritance calculator", href: "/tools/inheritance-calculator" },
    { label: "Succession certificate", href: "/guides/succession-certificate" },
    { label: "Property transfer", href: "/guides/property-transfer" },
  ],
  faqTitle: "Questions about inheritance",
  faqs: [
    {
      question: "Do sons and daughters inherit equally?",
      answer:
        "Under the Hanafi rules commonly applied in Pakistan, where there is a son the children share the residue and a son takes twice a daughter's share. A Shia estate is divided under Shia law. The school is a fact about the family, not a choice you make at the bank.",
    },
    {
      question: "Can a father leave everything to one child?",
      answer:
        "A will can give up to one third away after debts. The remaining two thirds follow the shares. A will that tries to give the whole estate to one child fails for the excess, unless the other heirs consent.",
    },
    {
      question: "What does a widow receive?",
      answer:
        "Under those Hanafi rules, one wife takes one eighth if the deceased left a child, and one quarter if he left none. If he left more than one wife, they share that one eighth or one quarter between them. The inheritance calculator on this site assumes one wife.",
    },
    {
      question: "Is a succession certificate the division?",
      answer:
        "The certificate lets the heirs collect an asset. The division is the personal-law arithmetic. Get the certificate so the bank will speak to you, and do the shares separately, in writing, with every heir named.",
    },
  ],
};
