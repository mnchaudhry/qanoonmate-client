import { TAX_YEAR_LABEL } from "./salary-tax.constants";

export const SALARY_TAX_COPY = {
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Tools", href: "/tools" },
  ],
  crumb: "Salary tax calculator",
  title: "Salary tax calculator Pakistan",
  lead: `Enter your salary to see your income tax for ${TAX_YEAR_LABEL}, month by month and for the year. The slabs are the salaried rates in the Finance Act 2026.`,
  salaryLabel: "Your salary",
  periods: { monthly: "Monthly", yearly: "Yearly" },
  results: { monthlyTax: "Tax per month", annualTax: "Tax per year", takeHome: "Take-home per month", effective: "Effective tax rate", slab: "Your slab" },
  note: `Uses the ${TAX_YEAR_LABEL} salaried slabs (1 July 2026 to 30 June 2027), where salary is more than 75% of taxable income. Allowances, deductions and withholding can change what you pay.`,
  slabTitle: `Salary tax slabs ${TAX_YEAR_LABEL}`,
  slabHeaders: { income: "Yearly taxable income", tax: "Tax" },
  exampleTitle: "How the tax is worked out",
  exampleIntro: "Each slab only taxes the part of your income that falls inside it. For a salary of Rs 150,000 a month:",
  exampleSteps: [
    "Yearly income is Rs 150,000 × 12 = Rs 1,800,000.",
    "That falls in the Rs 1,200,001 to Rs 2,200,000 slab: Rs 6,000 plus 11% of the amount above Rs 1,200,000.",
    "The amount above Rs 1,200,000 is Rs 600,000, and 11% of it is Rs 66,000.",
    "Yearly tax is Rs 6,000 + Rs 66,000 = Rs 72,000, or Rs 6,000 a month.",
  ],
  exampleLinks: [
    { label: "Read the Income Tax Ordinance 2001", href: "/acts/income-tax-ordinance-2001" },
    { label: "Register for an NTN", href: "/guides/ntn-registration" },
  ],
  faqTitle: "Questions about salary tax",
  faqs: [
    {
      question: "How much salary is tax-free in Pakistan?",
      answer: `For ${TAX_YEAR_LABEL}, a salaried person pays no income tax on yearly taxable income up to Rs 600,000, which is Rs 50,000 a month.`,
    },
    {
      question: "How much tax is deducted from a salary of Rs 100,000 a month?",
      answer: "Yearly income is Rs 1,200,000, which falls in the 1% slab: 1% of Rs 600,000 is Rs 6,000 a year, or Rs 500 a month.",
    },
    {
      question: "Does a higher slab tax all of my income at the higher rate?",
      answer: "No. The higher rate applies only to the part of your income above the start of that slab. The fixed amount covers the slabs below it.",
    },
    {
      question: "Is this the exact tax my employer will deduct?",
      answer: "It is an estimate. Your employer deducts tax on taxable salary, which can differ from gross salary because of allowances and other adjustments.",
    },
  ],
};
