export const INHERITANCE_COPY = {
  crumb: "Inheritance calculator",
  title: "Inheritance calculator Pakistan",
  lead: "Estimate Hanafi shares for a Muslim estate in Pakistan. Enter the net estate and the heirs this calculator knows: a spouse, sons, daughters, the father and the mother. The inheritance guide explains the order of funeral costs, debts and a will.",
  estateLabel: "Net estate",
  spouseLabel: "Spouse",
  spouses: { none: "None", husband: "Husband", wife: "Wife" },
  sonsLabel: "Sons",
  daughtersLabel: "Daughters",
  fatherLabel: "Father alive",
  motherLabel: "Mother alive",
  note: "One wife. Funeral expenses and debts should already be taken out. Siblings, grandparents, a will and a Shia estate are outside this estimate.",
  exampleTitle: "How a simple estate is shared",
  exampleIntro: "Take a net estate of Rs 800,000. The deceased left a wife, two sons and a daughter, and neither parent.",
  exampleSteps: [
    "The wife takes one eighth because there is a child: Rs 100,000.",
    "The remaining Rs 700,000 is the residue. A son takes twice a daughter's share of it.",
    "Two sons and one daughter make five parts. Each part is Rs 140,000.",
    "Each son receives Rs 280,000. The daughter receives Rs 140,000.",
  ],
  exampleLinks: [
    { label: "Read the inheritance guide", href: "/guides/inheritance" },
    { label: "Succession certificate", href: "/guides/succession-certificate" },
  ],
  faqTitle: "Questions about the inheritance calculator",
  faqs: [
    {
      question: "Which school of law does this use?",
      answer:
        "The Sunni Hanafi shares commonly applied to Muslim estates in Pakistan. A Shia family follows a different division. If you are unsure which school applies, ask before you rely on the figure.",
    },
    {
      question: "Why is part of the estate marked not assigned?",
      answer: "A spouse alone does not take the whole estate. This calculator has no siblings or grandparents to give the rest to, so it leaves that part unassigned and says so.",
    },
    {
      question: "Does this include a will?",
      answer:
        "Take funeral costs and debts off first, then set aside a valid will of up to one third, and enter what remains as the net estate. A will that tries to give more than one third needs the heirs' consent for the excess.",
    },
    {
      question: "Can I take this figure to the bank?",
      answer:
        "The bank asks for a succession certificate or a letter of administration, not for this estimate. Use the figure to agree the shares among the heirs, then collect the asset with the certificate.",
    },
  ],
};
