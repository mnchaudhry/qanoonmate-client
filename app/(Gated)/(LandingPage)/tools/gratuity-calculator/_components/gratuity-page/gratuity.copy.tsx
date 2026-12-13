export const GRATUITY_COPY = {
  crumb: "Gratuity calculator",
  title: "Gratuity calculator Pakistan",
  lead: "Estimate gratuity at thirty days' wages for each completed year of service, or for any part of a year over six months. That is the rate in Standing Order 12(6) where that order applies.",
  wagesLabel: "Last month's wages",
  yearsLabel: "Completed years",
  monthsLabel: "Extra months",
  note: "Thirty days' wages are taken as the last month's wages. A provident fund the employer matches, a dismissal for misconduct, or a provincial law with a different rate, changes what is actually paid.",
  results: { amount: "Estimated gratuity", years: "Years counted", basis: "Monthly wages used" },
  exampleTitle: "How the years are counted",
  exampleIntro: "Standing Order 12(6) counts a completed year, and it also counts a part of a year that is longer than six months as one year.",
  exampleSteps: [
    "Five years and two months count as five years. Two months are not more than six.",
    "Five years and seven months count as six years.",
    "Seven months, with no completed year, count as one year.",
    "The estimate is that many years multiplied by the last month's wages.",
  ],
  exampleLinks: [
    { label: "Labour laws in Pakistan", href: "/guides/labour-laws" },
    { label: "Minimum wage", href: "/guides/minimum-wage" },
  ],
  faqTitle: "Questions about gratuity",
  faqs: [
    {
      question: "Is gratuity payable if the worker resigns?",
      answer: "Standing Order 12(6) includes resignation, and it includes termination for a reason other than misconduct. Dismissal for misconduct is the case the order leaves out.",
    },
    {
      question: "What if the employer runs a provident fund?",
      answer:
        "Where the worker contributes and the employer's contribution is at least as much, gratuity is not payable for the period that fund has been in place. This calculator does not subtract a provident fund. Check the fund before you treat the figure as the sum due.",
    },
    {
      question: "Is the rate the same in every province?",
      answer:
        "Punjab and the Islamabad Capital Territory follow the thirty-day rate in Standing Order 12(6). A province can legislate a different rate, and a contract can do the same. Read the standing orders that cover the workplace.",
    },
    {
      question: "Which wage goes into the sum?",
      answer: "For a fixed-rated workman the order uses the wages admissible in the last month of service. Leave out a one-off bonus. Enter the regular monthly wage.",
    },
  ],
};
