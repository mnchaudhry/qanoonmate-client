import type { GuideContent } from './guides.types';

export const NIKAH_NAMA_GUIDE: GuideContent = {
  slug: 'nikah-nama',
  seo: {
    title: 'Nikah nama in Pakistan: columns, registration and copies',
    description: 'What the nikah nama is, which columns matter most, how a marriage is registered at the union council and how to get a NADRA marriage certificate.',
  },
  hero: {
    crumb: 'Nikah nama',
    title: 'Nikah nama in Pakistan',
    lead: 'The nikah nama is the official marriage contract. It records the dower, any conditions and whether the wife has the right to divorce. Read it before you sign.',
    image: { src: '/home/blog-nikahsample.webp', alt: 'A nikah nama form laid out on a table with a pen' },
    facts: [
      { label: 'Law', value: 'Muslim Family Laws Ordinance 1961, section 5' },
      { label: 'Registered by', value: 'Nikah Registrar' },
      { label: 'Kept at', value: 'Union Council' },
    ],
  },
  stepsTitle: 'How a marriage is registered',
  steps: [
    { title: 'Agree the terms before the nikah', body: 'Decide the dower, how much is paid now and later, and any conditions. These go into the nikah nama, so settle them with both families in advance.' },
    { title: 'Fill in the nikah nama at the ceremony', body: 'The Nikah Registrar fills in the form with the bride, the groom, the witnesses and the wakeel. Check every column before anyone signs.' },
    { title: 'Sign it', body: 'The bride, the groom, their witnesses and the registrar sign. Every party should get a copy.' },
    { title: 'Registration at the union council', body: 'The Nikah Registrar sends the nikah nama to the union council, where the marriage is registered.' },
    { title: 'Get the NADRA marriage certificate', body: 'Once registered, ask the union council for a computerized marriage registration certificate issued through NADRA. You need it for passports, visas and updating your CNIC.' },
  ],
  columnsTitle: 'The columns that matter most',
  columnsIntro: 'Most disputes later come from a few columns that were left blank or crossed out at the ceremony.',
  columns: [
    { number: '13', label: 'Amount of dower', why: 'The haq mehr agreed for the bride.' },
    { number: '14', label: 'Prompt and deferred dower', why: 'How much is payable on demand and how much later.' },
    { number: '15', label: 'Dower paid at the time of marriage', why: 'Proof of what was already paid.' },
    { number: '16', label: 'Property given in lieu of dower', why: 'Any property given instead of cash, with its value.' },
    { number: '17', label: 'Special conditions', why: 'Any terms both sides agree, such as where the couple will live.' },
    { number: '18', label: 'Right of divorce delegated to the wife', why: 'Whether the wife can divorce herself (talaq-e-tafweez), and on what terms.' },
    { number: '21', label: 'Whether the groom has an existing wife', why: 'Must be answered truthfully.' },
    { number: '22', label: 'Permission for a second marriage', why: 'Whether the Arbitration Council allowed it, if the groom is already married.' },
  ],
  checklistTitle: 'What to bring',
  checklist: ['CNICs of the bride and groom', 'CNICs of the two witnesses', 'CNIC of the wakeel, if there is one', 'Passport photos of the bride and groom', 'The agreed dower and conditions, written down'],
  related: [
    { label: 'What is haq mehr?', href: '/blogs/haq-mehr' },
    { label: 'Divorce and khula guide', href: '/guides/divorce-and-khula' },
    { label: 'Ask a question about your nikah nama', href: '/chat' },
  ],
  faqTitle: 'Questions about the nikah nama',
  faqs: [
    { question: 'Is a nikah valid if it is not registered?', answer: 'Registration is required by law under section 5 of the Muslim Family Laws Ordinance 1961, and an unregistered marriage is much harder to prove. Register it so the marriage can be proved for a CNIC, passport, inheritance or a court case.' },
    { question: 'Can column 18 be filled in after the nikah?', answer: 'Changing a signed nikah nama is not straightforward. Agree on the right of divorce before the ceremony and make sure it is written in column 18 before signing.' },
    { question: 'How do I get a copy of my nikah nama?', answer: 'Ask the union council where the marriage was registered. You can also ask for the NADRA marriage registration certificate there.' },
    { question: 'Is the nikah nama in Urdu or English?', answer: 'The standard form is printed in Urdu, and many union councils also have it with English headings.' },
  ],
};
