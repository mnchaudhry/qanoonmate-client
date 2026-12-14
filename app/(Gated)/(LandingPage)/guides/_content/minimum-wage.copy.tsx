import type { GuideContent } from "./guides.types";
import { assetUrl } from "@/lib/assets";

export const MINIMUM_WAGE_GUIDE: GuideContent = {
  slug: "minimum-wage",
  seo: { title: "Minimum wage in Pakistan", description: "Who sets the minimum wage, why each province notifies its own monthly rate, and what a worker can do when pay falls below that rate." },
  hero: {
    crumb: "Minimum wage",
    title: "Minimum wage in Pakistan",
    lead: "The minimum wage is the lowest monthly rate a covered worker must be paid. Provinces notify their own rates, and the figure changes when a new notification is issued.",
    image: { src: assetUrl("home/blog-gratuity.webp"), alt: "A factory worker shaking hands with a woman who is handing him an envelope" },
    facts: [
      { label: "Set by", value: "Each province, by notification" },
      { label: "Checked against", value: "The latest gazette for that province" },
      { label: "Related", value: "Payment of wages and the standing orders" },
    ],
  },
  stepsTitle: "How to find the rate that applies",
  steps: [
    {
      title: "Name the province of the workplace",
      body: "After the Eighteenth Amendment, labour is a provincial subject. A factory in Lahore and a factory in Karachi are not on the same notification. Start with the province where the worker is employed.",
    },
    {
      title: "Read the latest notification",
      body: "The provincial labour department notifies a monthly minimum wage, often with a different figure for unskilled workers and for workers in named trades. The rate in last year's newspaper is not the rate in force. Read the notification that is current.",
    },
    {
      title: "See who is covered",
      body: "Minimum-wage laws cover workers in the establishments and categories the statute and the notification name. A domestic arrangement or a genuine contractor can sit outside that list. The appointment letter and the place of work tell you which side a person is on.",
    },
    {
      title: "Compare it with the wage actually paid",
      body: "Compare the notified monthly rate with the wage paid for the month, including the allowances the notification says must be counted. A daily-wage worker's pay is checked by turning the monthly rate into the daily figure the notification uses.",
    },
    {
      title: "If the pay is short, claim the difference",
      body: "The payment-of-wages law and the labour department for that province are where a worker claims the unpaid difference. Keep wage slips, bank transfers and the appointment letter. The limitation period is in the provincial statute, so file while the slips are still to hand.",
    },
  ],
  columnsTitle: "What the rate is made of",
  columnsIntro: "A single number for the whole country would be the wrong number. These are the pieces to look up.",
  columns: [
    { kicker: "Province", label: "Whose notification", why: "Punjab, Sindh, Khyber Pakhtunkhwa, Balochistan and Islamabad each publish their own." },
    { kicker: "Category", label: "Skilled or unskilled", why: "The notification can set more than one rate." },
    { kicker: "Date", label: "When it started", why: "A new budget notification replaces the old rate from the date it states." },
    { kicker: "Slip", label: "What was paid", why: "The claim is the gap between the notified rate and the wage received." },
  ],
  checklistTitle: "What to keep",
  checklist: [
    "The appointment letter or the contract",
    "Wage slips or bank entries for the months in question",
    "The provincial notification you are relying on, with its date",
    "The name of the establishment and the province of the workplace",
    "Overtime sheets, if the dispute includes hours above the ordinary day",
  ],
  related: [
    { label: "Labour laws in Pakistan", href: "/guides/labour-laws" },
    { label: "Gratuity calculator", href: "/tools/gratuity-calculator" },
    { label: "Find a lawyer", href: "/lawyers" },
  ],
  faqTitle: "Questions about the minimum wage",
  faqs: [
    {
      question: "What is the minimum wage in Pakistan this year?",
      answer:
        "There is a notified rate for each province, and it changes when that province issues a new notification. Quote the figure from the current gazette for the province of the workplace. A national headline usually prints one province's number and leaves the others out.",
    },
    {
      question: "Does the same rate apply in every city?",
      answer:
        "Cities in the same province usually share that province's notification, unless the notification itself sets a different rate for a trade or an area. A city in another province is on a different notification.",
    },
    {
      question: "Can an employer pay less if the worker agrees?",
      answer: "A worker cannot sign away the statutory minimum. If the law covers that worker, the notified rate is the floor. An agreement that names a lower wage does not replace the notification.",
    },
    {
      question: "Is the minimum wage the same as gratuity?",
      answer:
        "The minimum wage is the monthly floor for covered work. Gratuity is a separate payment when employment ends, worked out from length of service under the standing orders. A worker can be owed both.",
    },
  ],
};
