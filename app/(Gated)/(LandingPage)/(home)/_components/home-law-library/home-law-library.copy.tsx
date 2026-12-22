import type { LibraryCollectionCopy, LibraryCollectionId } from './home-law-library.types';

export const LAW_LIBRARY_COPY = {
  eyebrow: 'Law library',
  titleStart: 'Read Pakistani law',
  titleAccent: 'for free',
  description: 'Acts, court judgments, guides, templates and legal terms, each on its own page. Reading is free; credits are only used when you ask, summarize or draft.',
  navLabel: 'Law library collections',
  open: 'Open',
  ask: 'Ask a question',
};

export const LIBRARY_COLLECTION_COPY: Record<LibraryCollectionId, LibraryCollectionCopy> = {
  acts: {
    title: 'Acts',
    navLabel: 'Acts',
    imageAlt: 'Shelves of green statute volumes with one open on a ledge',
    rows: [
      { label: 'What is inside', text: 'Every Act in the library, split into its numbered sections.' },
      { label: 'Key sections', text: 'Listed on the page of the Act with the number, the heading and a plain summary.' },
    ],
    popularLabel: 'Most read',
    popular: ['Pakistan Penal Code', 'Code of Criminal Procedure', 'Code of Civil Procedure', 'Constitution of Pakistan'],
    browse: 'Browse all Acts',
  },
  'case-laws': {
    title: 'Case laws',
    navLabel: 'Case laws',
    imageAlt: 'A white marble courthouse at dusk',
    rows: [
      { label: 'What is inside', text: 'Judgments from the Supreme Court and the High Courts of Pakistan.' },
      { label: 'Finding one', text: 'Search by topic, court or citation.' },
      { label: 'Reading', text: 'Read the full judgment for free, or get a one-page summary of it.' },
    ],
    popularLabel: '',
    popular: [],
    browse: 'Browse case laws',
  },
  guides: {
    title: 'Guides',
    navLabel: 'Guides',
    imageAlt: 'An illustrated five-step path from a form to a certificate',
    rows: [
      { label: 'What is inside', text: 'Plain-language guides to common legal tasks in Pakistan.' },
      { label: 'Each guide', text: 'Lists the steps, the papers you need and the office involved, with links to the law behind it.' },
    ],
    popularLabel: 'Most read',
    popular: ['Nikah nama', 'Bail', 'Succession certificate', 'NTN registration'],
    browse: 'Browse all guides',
  },
  templates: {
    title: 'Templates',
    navLabel: 'Templates',
    imageAlt: 'A letter, a deed on stamp paper and a sealed notice',
    rows: [
      { label: 'What is inside', text: 'Formats for letters, deeds and notices used in Pakistan.' },
      { label: 'Using one', text: 'Read the format for free, or fill it in with your own details.' },
    ],
    popularLabel: 'Most used',
    popular: ['Rent agreement', 'Affidavit', 'Resignation letter', 'Legal notice'],
    browse: 'Browse all templates',
  },
  dictionary: {
    title: 'Legal dictionary',
    navLabel: 'Legal dictionary',
    imageAlt: 'A dictionary page with one line highlighted in green',
    rows: [
      { label: 'What is inside', text: 'Legal words from notices, court papers and the news.' },
      { label: 'Each term', text: 'Explained in plain English, with the law it comes from.' },
    ],
    popularLabel: 'Common terms',
    popular: ['Bail', 'FIR', 'Khula', 'Stay order'],
    browse: 'Open the dictionary',
  },
};
