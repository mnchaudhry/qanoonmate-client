import { SITE_HREFS as H } from '../../../_components/site-links/site-links.constants';
import type { LibraryCollection } from './home-law-library.types';

export const LIBRARY_COLLECTIONS: LibraryCollection[] = [
  {
    id: 'acts',
    href: H.acts,
    imageSrc: '/home/library-acts.webp',
    analyticsSection: 'acts',
    popularHrefs: [H.ppc, H.crpc, H.cpc, H.constitution],
  },
  {
    id: 'case-laws',
    href: H.caseLaws,
    imageSrc: '/home/library-case.webp',
    analyticsSection: 'case-laws',
    popularHrefs: [],
  },
  {
    id: 'guides',
    href: H.guides,
    imageSrc: '/home/library-guides.webp',
    analyticsSection: 'guides',
    popularHrefs: [H.nikahNama, H.bail, H.successionCertificate, H.ntnRegistration],
  },
  {
    id: 'templates',
    href: H.templates,
    imageSrc: '/home/library-templates.webp',
    analyticsSection: 'drafts',
    popularHrefs: [H.rentAgreement, H.affidavit, H.resignationLetter, H.legalNotice],
  },
  {
    id: 'dictionary',
    href: H.legalDictionary,
    imageSrc: '/home/library-dict.webp',
    analyticsSection: 'dictionary',
    popularHrefs: ['/legal-dictionary/bail', '/legal-dictionary/fir', '/legal-dictionary/khula', '/legal-dictionary/stay-order'],
  },
];

export const LIBRARY_ASK_HREF = '/chat';
