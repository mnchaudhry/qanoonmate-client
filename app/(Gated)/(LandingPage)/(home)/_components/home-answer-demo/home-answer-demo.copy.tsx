import { DEMO_CITATION_HREFS } from './home-answer-demo.constants';
import type { DemoAnswer } from './home-answer-demo.types';

export const ANSWER_DEMO_COPY = {
  eyebrow: 'Example answer',
  title: 'An answer, with the law beside it',
  lead: 'Every answer names the section it relies on, and you can read that section right next to it.',
  tryLabel: 'Try',
  answerLabel: 'Answer',
  sourceLabel: 'Source',
  sectionSaysLabel: 'What the section says',
  readSection: 'Read the full section',
  exampleBadge: 'Example',
  inputPlaceholder: 'Ask your own question about Pakistani law',
  inputLabel: 'Your question',
  send: 'Ask QanoonMate',
  disclaimer: "Answers explain the law. They are not a lawyer's advice on your case.",
};

export const DEMO_ANSWERS: DemoAnswer[] = [
  {
    id: 'cheque',
    question: 'What is the punishment for a bounced cheque?',
    answer: 'Issuing a cheque dishonestly to repay a loan or meet an obligation is an offence if the cheque is then not honoured. It can be punished with imprisonment of up to three years, a fine, or both.',
    act: 'Pakistan Penal Code, 1860',
    section: 'Section 489-F',
    sectionHeading: 'Dishonestly issuing a cheque',
    sectionSummary: 'Covers a cheque given to repay a loan or fulfil an obligation that is dishonoured when presented. The person who issued it can be punished with up to three years in prison, a fine, or both, unless they show the cheque was not issued dishonestly.',
    citationHref: DEMO_CITATION_HREFS.ppc489f,
  },
  {
    id: 'fir',
    question: 'What can I do if the police refuse to register my FIR?',
    answer: 'You can apply to the Justice of the Peace, who is the Sessions Judge of your district. If your complaint shows an offence, they can direct the police to register the FIR.',
    act: 'Code of Criminal Procedure, 1898',
    section: 'Section 22-A',
    sectionHeading: 'Powers of the Justice of the Peace',
    sectionSummary: 'Lets the Justice of the Peace hear complaints that the police have not registered a case or have neglected their duty, and give the police directions to act.',
    citationHref: DEMO_CITATION_HREFS.crpc22a,
  },
  {
    id: 'section144',
    question: 'What does Section 144 allow?',
    answer: 'It lets a magistrate issue an urgent order to prevent danger or disturbance, for example banning gatherings in an area. The order lasts for a limited period.',
    act: 'Code of Criminal Procedure, 1898',
    section: 'Section 144',
    sectionHeading: 'Urgent orders in cases of nuisance or danger',
    sectionSummary: 'Allows a magistrate to order people to stop a certain act, or to take certain action, when it is needed quickly to prevent danger, obstruction or a disturbance of public peace.',
    citationHref: DEMO_CITATION_HREFS.crpc144,
  },
];
