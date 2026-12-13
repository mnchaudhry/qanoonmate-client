import type { SummaryModeCopy, SummaryModeId } from './home-summaries.types';

export const SUMMARIES_COPY = {
  eyebrow: 'Summaries',
  title: 'Long legal documents, summarized',
  description: 'Paste or upload an Act, a judgment or a contract and read what it says in a few short points.',
  tabsLabel: 'What to summarize',
  sourceLabel: 'You give it',
  summaryLabel: 'You get back',
  example: 'Example',
  examplesLabel: 'Try asking',
  cta: 'Summarize a document',
};

export const SUMMARY_MODE_COPY: Record<SummaryModeId, SummaryModeCopy> = {
  act: {
    tab: 'An Act or section',
    sourceKind: 'Section',
    sourceTitle: 'Section 489-F, Pakistan Penal Code',
    summaryRows: [
      { label: 'What it covers', text: 'Dishonestly issuing a cheque to repay a loan or meet an obligation, when the cheque is not honoured.' },
      { label: 'Punishment', text: 'Imprisonment of up to three years, a fine, or both.' },
      { label: 'Where it comes up', text: 'Complaints about bounced cheques, often reported to the police.' },
    ],
    examples: ['Summarize Section 489-F of the Pakistan Penal Code', 'What are the main parts of the Code of Civil Procedure?'],
  },
  case: {
    tab: 'A judgment',
    sourceKind: 'Judgment',
    sourceTitle: 'A High Court bail judgment',
    summaryRows: [
      { label: 'The question', text: 'Whether the accused should be released on bail while the trial goes on.' },
      { label: 'What the court weighed', text: 'The offence charged, the evidence so far and whether the accused might abscond.' },
      { label: 'The outcome', text: 'The decision in one line, with the reasons the court gave.' },
    ],
    examples: ['Summarize this bail judgment and its reasons', 'List the earlier cases this judgment relies on'],
  },
  document: {
    tab: 'A contract or document',
    sourceKind: 'Agreement',
    sourceTitle: 'A rent agreement you upload',
    summaryRows: [
      { label: 'Parties', text: 'The landlord and the tenant, named as they appear in the agreement.' },
      { label: 'Key terms', text: 'Rent, security deposit, duration and notice period, as a short list.' },
      { label: 'Read closely', text: 'Clauses worth a second look before you sign, listed separately.' },
    ],
    examples: ['Summarize this agreement in five points', 'Pull out the parties, dates and obligations'],
  },
  topic: {
    tab: 'A legal topic',
    sourceKind: 'Topic',
    sourceTitle: 'Inheritance under Muslim law',
    summaryRows: [
      { label: 'Wife', text: 'One-eighth of the estate if the deceased had children, one-quarter if not.' },
      { label: 'Children', text: 'A son receives twice the share of a daughter.' },
      { label: 'Next step', text: 'Heirs claim bank accounts and other movable assets with a succession certificate.' },
    ],
    examples: ['Explain inheritance shares under Muslim law', 'How does a succession certificate work?'],
  },
};
