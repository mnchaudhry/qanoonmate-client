import type { BlogPostCopy, BlogPostSlug } from "./blog-posts.types";

const FIR_BODY = `An FIR is the First Information Report. It is the note the police write when someone reports a cognizable offence. Section 154 of the Code of Criminal Procedure, 1898, is the section that requires that note.

## When the police must record an FIR

A cognizable offence is one the police may investigate without a magistrate's order first. Many offences in the [Pakistan Penal Code](/acts/pakistan-penal-code) are cognizable, including theft, robbery, and hurt. For those, the officer in charge of the police station writes down the information, reads it back to the person who gave it, and takes that person's signature.

A non-cognizable offence is the other group. The police do not open an investigation on their own. They record what you said and send you to a magistrate. If you do not know which group your complaint is in, describe what happened and ask the officer which register the entry will go in.

The difference matters because people often leave the station thinking a daily-diary entry is an FIR. Ask for the register name and the number. An entry in the daily diary is not the same document as an FIR, and it does not start the same investigation.

## Where to register it

Go to the police station for the place where the offence happened. You can report it yourself. Someone who saw it, or a relative, can report it too. A written account helps. So do papers that show what happened, such as a medical slip, a cheque, photographs, or messages.

Tell the officer what happened, when it happened, and where. Name the person if you know who it was, and name anyone who saw it. Say what you want the police to do. Stick to what you know. A report you know is false can itself be an offence.

You do not need a special form to start. You can speak the facts, or you can hand over a written application and ask the officer to enter it under section 154. If you hand over a writing, keep a copy that shows the date and the police station.

## What you should leave with

The officer enters the report in the FIR register. You are entitled to a copy, free of cost. Before you leave, check that the copy matches what you said. The time, the place, and the names should be the ones you gave. Write down the FIR number, the date, and the name of the police station, and keep that copy with your other papers.

The FIR is not a finding that anyone is guilty. It opens the police record. The investigation, the report to the court, and the trial come later. Do not treat the FIR number as the end of the matter, and do not add facts later that you cannot stand by.

## If the police refuse

Ask the station to record the refusal, or hand in a written application to the station house officer and keep a receiving copy. If the information discloses a cognizable offence and the station still will not register it, section 22-A of the Code of Criminal Procedure lets you apply to an ex-officio Justice of the Peace. In practice that is a sessions judge. The application asks the court to direct the police to register the FIR and investigate.

You can also file a private complaint before a magistrate under section 200 of the same Code. That complaint goes to the court. It is not another name for an FIR, and the procedure is different. A lawyer can tell you which path fits the facts you have.

This page is general information about the Code. It is not advice on a case. Read the section yourself, and ask a lawyer before you file. [Start from the home page](/) for the law library, and see the other [guides on the blog](/blogs).`;

const MEHR_BODY = `Haq mehr is the dower a husband owes his wife in a Muslim marriage. It is her property. It is not a payment to her parents, and it is not the cost of the wedding.

## Where it is written

The nikah registrar records the mehr in the nikah nama. The form has columns for the amount, for whether that amount is prompt or deferred, and for the form of payment: money, gold, or other property. Read those columns on the signed form. What was said at the wedding does not replace what was written.

If no amount was fixed, the wife can still claim a proper dower. A court then looks at the family's position and at what was customary. A fixed amount in the nikah nama is simpler to prove, so the figure should be filled in before anyone signs.

Ask for your own copy of the nikah nama from the registrar. Check the names, the amount, and the prompt or deferred column before you leave. A blank column is harder to repair later than a column that was filled in and signed.

## Prompt mehr and deferred mehr

Prompt mehr, called muajjal, is payable when the wife asks for it. Couples often pay part of it at the nikah and leave the rest outstanding. She does not have to wait for a divorce to ask for the unpaid part.

Deferred mehr, called muwajjal, is payable later. The nikah nama should say when. If the form does not name a date, deferred mehr is commonly treated as due on divorce or on the husband's death. The column on your form is the one that decides, so do not rely on a speech that contradicts it.

The mehr can be a sum of money, a weight of gold, or another piece of property. If it is gold, write the weight. A rupee figure alone will not mean the same thing in a later year. If part was paid at the nikah, write that part on the form or on a separate receipt so the unpaid balance is clear.

## How a wife claims it

Unpaid mehr is claimed in a family court. The West Pakistan Family Courts Act, 1964, lists dower among the matters those courts hear. The wife can sue for the amount in the nikah nama, and for any part that was promised and not paid.

She can remit the mehr, in whole or in part. The remission should be her own decision. A court can look at a waiver that was signed under pressure. Do not treat a signature at the nikah as a waiver unless that is what the column says and she meant it.

The claim is a civil family matter. It is not a criminal case, and it does not depend on a police report. Take the nikah nama to a lawyer if the husband disputes the amount or says it was already paid.

## What to keep

Keep the nikah nama, the registrar's receipt, and any writing that shows a part payment. If gold was handed over, a note of the weight and the date is useful. If the form is in Urdu, keep that copy. A translation is a help, not a replacement.

If the registrar's office later issues a computerized copy, keep that with the original. The original signatures are what a court will want to see if the amount is disputed.

This page is general information about mehr. It is not advice on a dispute. [Start from the home page](/) for the law library, and see the other [guides on the blog](/blogs).`;

export const BLOG_POST_COPY: Record<BlogPostSlug, BlogPostCopy> = {
  "what-is-an-fir": {
    title: "What is an FIR and how to register one",
    description: "What an FIR is under section 154 of the Code of Criminal Procedure, where to register it, and what to do if the police refuse.",
    body: FIR_BODY,
  },
  "haq-mehr": {
    title: "Haq mehr in Islam and in Pakistani law",
    description: "What haq mehr is, how prompt and deferred dower are written in the nikah nama, and how a wife claims it in a family court.",
    body: MEHR_BODY,
  },
};
