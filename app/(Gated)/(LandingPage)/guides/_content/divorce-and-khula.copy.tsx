import type { GuideContent } from "./guides.types";
import { assetUrl } from "@/lib/assets";

export const DIVORCE_KHULA_GUIDE: GuideContent = {
  slug: "divorce-and-khula",
  seo: {
    title: "Divorce and khula in Pakistan",
    description: "How talaq is notified under the Muslim Family Laws Ordinance, how khula proceeds in the family court, and which paper the union council issues.",
  },
  hero: {
    crumb: "Divorce and khula",
    title: "Divorce and khula in Pakistan",
    lead: "A husband who pronounces talaq has to notify the union council. A wife who wants the marriage dissolved asks the family court for khula, or for dissolution on a statutory ground. The two paths are different.",
    image: { src: assetUrl("home/blog-mehr.webp"), alt: "A red dupatta, a ring box, flower garlands and a marriage document on silk" },
    facts: [
      { label: "Talaq notice", value: "Muslim Family Laws Ordinance 1961, section 7" },
      { label: "Khula and other forms", value: "Section 8 of the same Ordinance" },
      { label: "Wife's grounds", value: "Dissolution of Muslim Marriages Act 1939" },
    ],
  },
  stepsTitle: "How each path proceeds",
  steps: [
    {
      title: "Talaq starts with a written notice",
      body: "Section 7 of the Muslim Family Laws Ordinance 1961 requires a husband who pronounces talaq to give the Chairman of the union council written notice, and a copy to the wife. The talaq that was only spoken, and never notified, is the one people later cannot prove.",
    },
    {
      title: "Ninety days, and an arbitration council",
      body: "The Chairman forms an Arbitration Council and tries reconciliation. A talaq that was properly notified takes effect after ninety days from the day the notice was received, unless the parties reconcile or the wife is pregnant, in which case section 7 extends the period. Use the dates on the notice, not a guess.",
    },
    {
      title: "Khula is the wife's application to the court",
      body: "Section 8 applies the same Ordinance to other forms of dissolution. Khula is asked for in the family court. The wife tells the court that she cannot remain in the marriage. The court can dissolve it. What happens to the dower depends on the facts and on what has already been paid.",
    },
    {
      title: "A statutory ground is a different suit",
      body: "The Dissolution of Muslim Marriages Act 1939 lists grounds on which a woman married under Muslim law can ask for dissolution, including cruelty and failure to maintain. That suit is not the same as khula, and it does not start from a promise to return the dower.",
    },
    {
      title: "Collect the union council certificate",
      body: "After a notified talaq takes effect, the union council's record is the paper other offices ask for. After a court decree of khula or dissolution, keep the decree and have the union council record updated so NADRA and a later nikah registrar can see it.",
    },
  ],
  columnsTitle: "Three ways a marriage ends",
  columnsIntro: "The name of the procedure decides the office, the form and the waiting period.",
  columns: [
    { kicker: "Section 7", label: "Talaq by the husband", why: "Written notice to the Chairman, a copy to the wife, then ninety days." },
    { kicker: "Khula", label: "Dissolution asked by the wife", why: "A family-court decree. The dower is part of what the court considers." },
    { kicker: "1939 Act", label: "Dissolution on a listed ground", why: "Cruelty, non-maintenance and the other grounds the Act names." },
    { kicker: "Column 18", label: "Delegated divorce", why: "If the nikah nama gives the wife a right of talaq, she exercises that right on the terms written there." },
  ],
  checklistTitle: "Papers to gather",
  checklist: [
    "The nikah nama, including column 18 and the dower columns",
    "CNICs of both spouses",
    "For talaq, a copy of the notice and proof it reached the Chairman and the wife",
    "For a court case, the addresses where each spouse can be served",
    "Any earlier decree or union-council certificate about this marriage",
  ],
  related: [
    { label: "Nikah nama", href: "/guides/nikah-nama" },
    { label: "Find a lawyer", href: "/lawyers" },
    { label: "Ask a question", href: "/chat" },
  ],
  faqTitle: "Questions about divorce and khula",
  faqs: [
    {
      question: "Does a spoken talaq end the marriage the same day?",
      answer:
        "Section 7 requires written notice to the Chairman and a copy to the wife. The notified talaq takes effect ninety days after the Chairman receives the notice, unless the section's pregnancy rule extends that, or the parties reconcile. Keep the notice and the dates.",
    },
    {
      question: "Does khula always mean the wife returns the whole dower?",
      answer:
        "The family court decides the dissolution and deals with the dower in the same case. Prompt dower already paid, deferred dower still due, and the circumstances of the marriage all matter. Arrive with the nikah nama so the columns are in front of the judge.",
    },
    {
      question: "Can a wife divorce without going to court?",
      answer:
        "If column 18 of the nikah nama delegates the right of divorce to the wife, she can exercise it on the terms written there, and the notice rules of section 7 then apply. Without that delegation, khula and the 1939 Act go through the family court.",
    },
    {
      question: "Where is the divorce registered?",
      answer:
        "Talaq is notified to the Chairman of the union council. A court decree should also be taken to the union council so the marriage record matches the decree. NADRA's later certificates follow that record.",
    },
  ],
};
