import type { GuideContent } from "./guides.types";
import { assetUrl } from "@/lib/assets";

export const NIKAH_NAMA_GUIDE: GuideContent = {
  slug: "nikah-nama",
  seo: {
    title: "Nikah nama in Pakistan",
    description: "What the nikah nama records, which columns to read before you sign, how the union council registers the marriage, and how to get the NADRA certificate.",
  },
  hero: {
    crumb: "Nikah nama",
    title: "Nikah nama in Pakistan",
    lead: "The nikah nama is the official marriage contract. It records the dower, any conditions, and whether the wife has the right of divorce. Read it before anyone signs.",
    image: { src: assetUrl("home/blog-nikahsample.webp"), alt: "A 3D illustration of a form with ticked columns, a pen and a magnifying glass" },
    facts: [
      { label: "Law", value: "Muslim Family Laws Ordinance 1961, section 5" },
      { label: "Registered by", value: "Nikah Registrar" },
      { label: "Record kept at", value: "Union Council" },
    ],
  },
  stepsTitle: "How a marriage is registered",
  steps: [
    {
      title: "Agree the terms before the nikah",
      body: "Decide the dower, how much is paid now and how much later, and any conditions about where the couple will live. Those terms are written into the nikah nama, so settle them with both families before the ceremony.",
    },
    {
      title: "Fill the form at the ceremony",
      body: "The Nikah Registrar fills the form with the bride, the groom, the witnesses and the wakeel, if there is one. Ask to see every column. A blank column is still an answer, and a crossed-out column is hard to fix later.",
    },
    {
      title: "Sign it and keep a copy",
      body: "The bride, the groom, the witnesses and the registrar sign. Every party should leave with a copy. The copy is what you show when you ask the union council for the computerized certificate.",
    },
    {
      title: "Registration at the union council",
      body: "Section 5 of the Muslim Family Laws Ordinance 1961 requires the marriage to be registered. The Nikah Registrar sends the nikah nama to the union council, and the marriage is entered in the register there.",
    },
    {
      title: "Get the NADRA marriage certificate",
      body: "After the union council has registered the nikah, ask there for the computerized marriage registration certificate issued through NADRA. Passport offices, visa desks and CNIC updates ask for that certificate.",
    },
  ],
  columnsTitle: "The columns that matter most",
  columnsIntro: "Most later disputes start from a few columns that were left blank or crossed out at the ceremony. Read these before you sign.",
  columns: [
    { kicker: "Column 13", label: "Amount of dower", why: "The haq mehr agreed for the bride." },
    { kicker: "Column 14", label: "Prompt and deferred dower", why: "How much is payable on demand, and how much later." },
    { kicker: "Column 15", label: "Dower paid at the marriage", why: "A record of what was already paid." },
    { kicker: "Column 16", label: "Property in lieu of dower", why: "Any property given instead of cash, with its value." },
    { kicker: "Column 17", label: "Special conditions", why: "Terms both sides agree, such as where the couple will live." },
    { kicker: "Column 18", label: "Divorce delegated to the wife", why: "Whether the wife can pronounce talaq herself, and on what terms." },
    { kicker: "Column 21", label: "An existing wife", why: "The groom must answer this truthfully." },
    { kicker: "Column 22", label: "Permission for another marriage", why: "Whether the Arbitration Council allowed it, if the groom is already married." },
  ],
  checklistTitle: "What to bring",
  checklist: [
    "CNICs of the bride and the groom",
    "CNICs of the two witnesses",
    "CNIC of the wakeel, if there is one",
    "Photographs of the bride and the groom",
    "The agreed dower and conditions, written down",
  ],
  related: [
    { label: "Check a NADRA marriage certificate", href: "/blogs/nadra-marriage-certificate" },
    { label: "Haq mehr in Islam and Pakistani law", href: "/blogs/haq-mehr" },
    { label: "Divorce and khula", href: "/guides/divorce-and-khula" },
    { label: "Inheritance in Pakistan", href: "/guides/inheritance" },
    { label: "Ask about a nikah nama", href: "/chat" },
  ],
  faqTitle: "Questions about the nikah nama",
  faqs: [
    {
      question: "Is a nikah valid if it is not registered?",
      answer:
        "Registration is required by section 5 of the Muslim Family Laws Ordinance 1961. An unregistered marriage is much harder to prove when you need a CNIC update, a passport, a share in inheritance, or an order from a family court. Register it with the Nikah Registrar and the union council.",
    },
    {
      question: "Can column 18 be filled in after the nikah?",
      answer:
        "Changing a signed nikah nama is a fresh agreement, and it is easy to dispute. Decide the delegated right of divorce before the ceremony, and make sure column 18 is filled before anyone signs.",
    },
    {
      question: "How do I get a copy of my nikah nama?",
      answer: "Ask the union council where the marriage was registered. The same office is where you apply for the NADRA marriage registration certificate.",
    },
    {
      question: "Is the form in Urdu or English?",
      answer:
        "The standard nikah nama is printed in Urdu. Many union councils also print English headings beside the Urdu text. If you cannot read the form, ask someone you trust to read each column aloud before you sign.",
    },
  ],
};
