import type { GuideContent } from "./guides.types";
import { assetUrl } from "@/lib/assets";

export const NTN_GUIDE: GuideContent = {
  slug: "ntn-registration",
  seo: {
    title: "NTN registration in Pakistan",
    description: "How to register for a National Tax Number with FBR, when a CNIC is already the number, and what a salaried person and a new company each file.",
  },
  hero: {
    crumb: "NTN registration",
    title: "NTN registration in Pakistan",
    lead: "A National Tax Number is the registration FBR uses for income tax. For many individuals the CNIC already works as that number. A business still registers on IRIS before it files.",
    image: { src: assetUrl("home/features-library.webp"), alt: "A woman in a library reading on a tablet, law books on the shelves behind her" },
    facts: [
      { label: "Law", value: "Income Tax Ordinance 2001, section 181" },
      { label: "Office", value: "Federal Board of Revenue" },
      { label: "Filed on", value: "IRIS" },
    ],
  },
  stepsTitle: "How registration works",
  steps: [
    {
      title: "Decide who is registering",
      body: "An individual, an association of persons and a company are different taxpayers. A salaried person, a sole proprietor, a partnership and a private limited company each have their own form of registration on IRIS.",
    },
    {
      title: "Use the CNIC where it already is the number",
      body: "Section 181 of the Income Tax Ordinance 2001 is the registration section. For an individual, FBR treats the CNIC as the National Tax Number once the person is on the tax roll. You still open an IRIS account so you can see the record and file a return.",
    },
    {
      title: "Open IRIS and enter the particulars",
      body: "On IRIS, create the account with the CNIC, the mobile number and the email you can still open next year. Enter the name as it is on the CNIC, the address, and the source of income. A mismatch with NADRA is the usual reason an application sits unfinished.",
    },
    {
      title: "A company registers after incorporation",
      body: "SECP incorporation under the Companies Act 2017 produces a company that then registers with FBR for its own National Tax Number. The company's number is not the director's CNIC. The director may also be registered as an individual.",
    },
    {
      title: "File when a return is due",
      body: "Registration is the start. A return is due when the Ordinance says so for that person, including many salaried people whose employer already deducted tax under section 149. The deduction is not a substitute for the return when a return is required.",
    },
  ],
  columnsTitle: "Which number you are looking at",
  columnsIntro: "People search for an NTN and find three different numbers. Only one of them is the income-tax registration.",
  columns: [
    { kicker: "CNIC", label: "The individual's number", why: "For a person, the CNIC is the number FBR uses once they are registered." },
    { kicker: "STRN", label: "Sales tax, if it applies", why: "A sales tax registration number is a different registration, for a taxable supply." },
    { kicker: "SECP", label: "The company number", why: "Incorporation comes from SECP. The tax number comes from FBR afterwards." },
    { kicker: "Section 149", label: "Tax already deducted", why: "An employer's salary deduction does not by itself open or close your IRIS account." },
  ],
  checklistTitle: "What to have ready",
  checklist: [
    "CNIC, with the name spelled as NADRA has it",
    "A mobile number and an email you will still use at filing time",
    "The address you want on the tax record",
    "For a business, the business name and the source of income",
    "For a company, the SECP incorporation papers and the directors' CNICs",
  ],
  related: [
    { label: "Salary tax calculator", href: "/tools/salary-tax-calculator" },
    { label: "Income Tax Ordinance 2001", href: "/acts/income-tax-ordinance-2001" },
    { label: "Register a company", href: "/guides/company-registration" },
  ],
  faqTitle: "Questions about NTN registration",
  faqs: [
    {
      question: "Is my CNIC already my NTN?",
      answer:
        "For an individual, FBR uses the CNIC as the National Tax Number once the person is registered. Open IRIS with that CNIC to see whether a record already exists before you start a second application.",
    },
    {
      question: "Do I need an NTN if my employer deducts tax?",
      answer:
        "The employer deducts tax under section 149 and reports it against your CNIC. You still register and file when the Ordinance requires a return from you. The salary tax calculator estimates the slab. The return is what you file.",
    },
    {
      question: "How long does registration take?",
      answer:
        "IRIS often creates the individual record as soon as the particulars match NADRA. A case that fails the match, or a company registration, waits on the correction. There is no fixed number of days that covers every application.",
    },
    {
      question: "Can I register a business on my personal CNIC?",
      answer:
        "A sole proprietor files as an individual, on the CNIC. A partnership and a company are separate persons and take their own registration. Pick the person who will earn the income before you fill the form.",
    },
  ],
};
