import { SITE_HREFS } from "../../../_components/site-links/site-links.constants";
import type { ActStatuteContent } from "../_components/act-statute/act-statute.types";

const PAGE_PATH = "/acts/pakistan-penal-code";

export const PAKISTAN_PENAL_CODE = {
  path: PAGE_PATH,
  title: "PPC: the Pakistan Penal Code",
  description: "PPC is the Pakistan Penal Code, 1860. Read a section in the library for free, or ask which section applies. This is not legal advice on your case.",
  year: "1860",
  mark: "PPC",
  heading: "the Pakistan Penal Code",
  lead: "PPC is the short name for the Pakistan Penal Code, 1860, the statute that sets out criminal offences.",
  note: "Reading a section is free. A credit is used when QanoonMate writes an answer. This page does not decide a criminal case.",
  breadcrumbs: [
    { label: "Home", href: SITE_HREFS.home },
    { label: "Acts", href: SITE_HREFS.acts },
    { label: "Pakistan Penal Code", href: PAGE_PATH },
  ],
  primary: { label: "Open the Acts library", href: "/knowledgebase/acts" },
  secondary: { label: "Ask which section", href: "/chat" },
  sectionsTitle: "Open a section",
  sectionsLead: "Each section has its own page. Open the number and read the wording there.",
  sections: [
    { number: "489-F", label: "Dishonestly issuing a cheque", href: "/acts/pakistan-penal-code/section-489-f" },
    { number: "420", label: "Cheating", href: "/acts/pakistan-penal-code/section-420" },
    { number: "506", label: "Criminal intimidation", href: "/acts/pakistan-penal-code/section-506" },
  ],
  aside: "The Code of Criminal Procedure is a different statute. It covers how a criminal case moves. The PPC names the offence.",
  questionsTitle: "Questions about the PPC",
  questions: [
    { question: "What is the full form of PPC?", answer: "PPC means Pakistan Penal Code. The statute is the Pakistan Penal Code, 1860." },
    { question: "Is the PPC the same as the CrPC?", answer: "No. The PPC names criminal offences. The Code of Criminal Procedure covers how a criminal case moves." },
    { question: "Do I pay to read a section?", answer: "No. Reading a section is free. A credit is used when the AI writes an answer or a summary of that section." },
    { question: "Does this page say whether I committed an offence?", answer: "No. It shows you where to read the section. A decision about your case comes from a lawyer, and then from a court." },
  ],
} satisfies ActStatuteContent;
