import type { GuideContent } from "./guides.types";
import { assetUrl } from "@/lib/assets";

export const LABOUR_LAWS_GUIDE: GuideContent = {
  slug: "labour-laws",
  seo: { title: "Labour laws in Pakistan", description: "Which labour laws apply after the Eighteenth Amendment, and where to look for wages, gratuity, standing orders and industrial relations." },
  hero: {
    crumb: "Labour laws",
    title: "Labour laws in Pakistan",
    lead: "Labour law in Pakistan is mostly provincial. Wages, standing orders, factories and industrial relations each have their own statute, and the province of the workplace decides which text applies.",
    image: { src: assetUrl("home/library-guides.webp"), alt: "An illustrated path of steps leading to a courthouse" },
    facts: [
      { label: "Since", value: "The Eighteenth Amendment" },
      { label: "Look up", value: "The province of the workplace" },
      { label: "Also federal", value: "Trans-provincial establishments, and Islamabad" },
    ],
  },
  stepsTitle: "How to find the law that applies",
  steps: [
    {
      title: "Start with the workplace",
      body: "Write down the province, and whether the establishment works in more than one province. A factory that stays inside one province is on that province's labour code. An establishment that is genuinely trans-provincial can still be on the federal statutes.",
    },
    {
      title: "Match the question to a statute",
      body: "Pay for the month is a payment-of-wages question. The lowest rate is a minimum-wage question. Gratuity at the end of service is a standing-orders question. A union or a strike is an industrial-relations question. Hours and safety in a factory follow the factories law. Shops follow the shops and establishments law.",
    },
    {
      title: "Read the provincial text",
      body: "Punjab, Sindh, Khyber Pakhtunkhwa and Balochistan have each replaced or re-enacted large parts of the old federal labour statutes. A commentary that quotes only the 1968 Standing Orders Ordinance may be wrong for a workplace in a province that has passed its own Act.",
    },
    {
      title: "See who counts as a worker",
      body: "Standing orders and industrial-relations laws define the workman or worker they cover. A person with hiring and firing authority is often outside that definition. The designation on a visiting card is weaker evidence than the work the person actually does.",
    },
    {
      title: "Keep the papers the statute names",
      body: "Appointment letters, wage slips, attendance and the notice of termination are the documents these laws expect an employer to have. A claim for unpaid wages or for gratuity is decided on those papers and on the section you cite.",
    },
  ],
  columnsTitle: "The subjects people ask about",
  columnsIntro: "Each subject has its own statute and its own forum. Naming the subject is half of finding the answer.",
  columns: [
    { kicker: "Wages", label: "What must be paid, and when", why: "Payment of wages, and the provincial minimum-wage notification." },
    { kicker: "Gratuity", label: "A sum at the end of service", why: "Standing orders: thirty days' wages a year where that text applies, subject to a provident fund." },
    { kicker: "Standing orders", label: "Classification and termination", why: "How a workman is hired, warned and dismissed in a covered establishment." },
    { kicker: "Relations", label: "Unions and disputes", why: "The industrial-relations law of the province, or the federal Act where it still applies." },
  ],
  checklistTitle: "Facts to write down first",
  checklist: [
    "The province of the workplace",
    "Whether the establishment also works in another province",
    "The worker's actual duties, not only the job title",
    "The date of joining and the last monthly wage",
    "Any provident fund or pension the employer pays into",
  ],
  related: [
    { label: "Experience letter format and sample", href: "/blogs/experience-letter-format" },
    { label: "Minimum wage", href: "/guides/minimum-wage" },
    { label: "Gratuity calculator", href: "/tools/gratuity-calculator" },
    { label: "Constitution of Pakistan", href: "/acts/constitution-of-pakistan" },
  ],
  faqTitle: "Questions about labour law",
  faqs: [
    {
      question: "Is there one labour code for Pakistan?",
      answer:
        "No single code covers every workplace. The Eighteenth Amendment moved labour to the provinces. Islamabad and some trans-provincial establishments still use the federal statutes. Start with the province of the workplace.",
    },
    {
      question: "Which law covers private companies?",
      answer:
        "A private company's factory, shop or office is covered by the provincial law for that kind of establishment: factories, shops and establishments, payment of wages, standing orders and industrial relations, as each statute defines its own scope.",
    },
    {
      question: "Does every employee get gratuity?",
      answer:
        "Gratuity under the standing orders is for a workman the order covers, when employment ends for a reason other than misconduct, and it can be replaced for the years a qualifying provident fund was in place. The gratuity calculator uses the thirty-day rate and says so.",
    },
    {
      question: "Where is a wage claim filed?",
      answer:
        "Unpaid wages go to the authority named in the payment-of-wages law of that province. Gratuity and termination disputes often go to the labour court under the industrial-relations law. The forum follows the subject.",
    },
  ],
};
