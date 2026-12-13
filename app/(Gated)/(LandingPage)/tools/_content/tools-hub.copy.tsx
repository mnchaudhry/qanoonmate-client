export const TOOLS_HUB_COPY = {
  seo: {
    title: "Free legal calculators for Pakistan",
    description: "Free calculators for Pakistan: salary income tax for 2026-27, Islamic inheritance shares and gratuity. Enter your figures and see the result at once.",
  },
  hero: {
    crumb: "Tools",
    title: "Free legal calculators",
    lead: "Work out salary tax, inheritance shares and gratuity in a few seconds. Each calculator shows how the figure is reached.",
  },
  tools: [
    { href: "/tools/salary-tax-calculator", title: "Salary tax calculator", body: "Income tax on a monthly or yearly salary for 2026-27, with take-home pay.", law: "Income Tax Ordinance 2001", icon: "tax" },
    { href: "/tools/inheritance-calculator", title: "Inheritance calculator", body: "Estimate Hanafi shares of a Muslim estate for a spouse, children and parents.", law: "Sunni Hanafi law", icon: "inheritance" },
    { href: "/tools/gratuity-calculator", title: "Gratuity calculator", body: "Gratuity at thirty days' wages for each completed year of service.", law: "Standing orders", icon: "gratuity" },
  ],
  openLabel: "Open the calculator",
} as const;
