import type { GuideContent } from "./guides.types";
import { assetUrl } from "@/lib/assets";

export const BAIL_GUIDE: GuideContent = {
  slug: "bail",
  seo: {
    title: "How bail works in Pakistan",
    description: "Bailable and non-bailable offences under the Code of Criminal Procedure, who can grant bail, and how a pre-arrest bail application is different.",
  },
  hero: {
    crumb: "Bail",
    title: "How bail works in Pakistan",
    lead: "Bail is release from custody while a criminal case goes on. Whether a court must grant it, or may refuse it, depends on the offence and on the stage of the case.",
    image: { src: assetUrl("home/blog-fir.webp"), alt: "A police station desk at night with a register open and an application being handed over" },
    facts: [
      { label: "Law", value: "Code of Criminal Procedure 1898" },
      { label: "Bailable", value: "Section 496" },
      { label: "Non-bailable", value: "Section 497" },
    ],
  },
  stepsTitle: "How a bail application moves",
  steps: [
    {
      title: "Name the offence",
      body: "Start with the section in the FIR or the complaint. The Pakistan Penal Code, or the special law named in the FIR, and the schedule to the Code of Criminal Procedure, say whether that offence is bailable.",
    },
    {
      title: "If the offence is bailable",
      body: "Section 496 says a person accused of a bailable offence who is arrested or detained without a warrant shall be released on bail. The officer in charge of the police station, or the court, takes a bond. The amount of the bond is set for that case.",
    },
    {
      title: "If the offence is non-bailable",
      body: "Section 497 leaves the grant of bail to the court. The court looks at the material so far, including whether there are reasonable grounds for believing the accused has committed an offence punishable with death, imprisonment for life, or imprisonment for ten years.",
    },
    {
      title: "Pre-arrest bail is a separate application",
      body: "Before arrest, a person who fears arrest can apply to the High Court or the Court of Session under section 498. That relief is discretionary. It is a different application from bail after arrest.",
    },
    {
      title: "After arrest, apply to the right court",
      body: "After arrest, the application goes to the magistrate, the Court of Session, or the High Court, depending on the offence and on what the lower court has already decided. A refusal at one level can be taken to the next court the Code allows.",
    },
  ],
  columnsTitle: "Three kinds of bail",
  columnsIntro: "People use the word bail for three different applications. The section number tells you which one you are in.",
  columns: [
    { kicker: "Section 496", label: "Bailable offence", why: "Release on bond when the offence is bailable." },
    { kicker: "Section 497", label: "Non-bailable offence", why: "The court decides. Some offences carry a stronger reason to refuse." },
    { kicker: "Section 498", label: "Direction by the higher court", why: "The High Court or the Court of Session can direct that bail be granted, including before arrest." },
    { kicker: "Bond", label: "The promise to appear", why: "Bail is release on a bond, with or without sureties, to attend when the court calls." },
  ],
  checklistTitle: "What the application needs",
  checklist: [
    "A copy of the FIR or the complaint, with the section numbers",
    "The order of any court that has already heard bail",
    "CNIC of the accused and of each surety you intend to offer",
    "The facts you say favour release, in short numbered paragraphs",
    "The name of the court that can hear this stage of the case",
  ],
  related: [
    { label: "Pakistan Penal Code", href: "/acts/pakistan-penal-code" },
    { label: "Code of Criminal Procedure", href: "/acts/code-of-criminal-procedure" },
    { label: "Find a lawyer", href: "/lawyers" },
  ],
  faqTitle: "Questions about bail",
  faqs: [
    {
      question: "Is every accused person entitled to bail?",
      answer:
        "A person accused of a bailable offence is released on bail under section 496. In a non-bailable offence the court decides under section 497. The FIR's section number is the first thing to check.",
    },
    {
      question: "What is pre-arrest bail?",
      answer:
        "It is an application, before the police arrest you, asking the High Court or the Court of Session for a direction under section 498. The court can refuse it. It is not the same application as bail after you are already in custody.",
    },
    {
      question: "Does bail end the case?",
      answer:
        "Bail releases the accused from custody on a bond while the case continues. The trial, the investigation and the charge still go on. Breaking the bond, or the conditions the court set, can bring the accused back into custody.",
    },
    {
      question: "Who sets the surety amount?",
      answer:
        "The court, or the officer acting under section 496, sets the bond and decides whether sureties are required. The amount is for that case. A surety is a person who promises the accused will attend.",
    },
  ],
};
