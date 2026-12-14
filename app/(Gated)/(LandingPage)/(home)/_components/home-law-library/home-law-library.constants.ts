import { SITE_HREFS as H } from '../../../_components/site-links/site-links.constants';
import type { LibraryCollection } from './home-law-library.types';
import { assetUrl } from "@/lib/assets";

export const LIBRARY_COLLECTIONS: LibraryCollection[] = [
  {
    id: 'acts',
    href: H.acts,
    imageSrc: assetUrl("home/library-acts.webp"),
    analyticsSection: 'acts',
    popularHrefs: [H.ppc, H.crpc, H.cpc, H.constitution],
  },
  {
    id: 'case-laws',
    href: H.caseLaws,
    imageSrc: assetUrl("home/library-case.webp"),
    analyticsSection: 'case-laws',
    popularHrefs: [],
  },
  {
    id: 'guides',
    href: H.guides,
    imageSrc: assetUrl("home/library-guides.webp"),
    analyticsSection: 'guides',
    popularHrefs: [H.nikahNama, H.bail, H.successionCertificate, H.ntnRegistration],
  },
  {
    id: 'templates',
    href: H.templates,
    imageSrc: assetUrl("home/library-templates.webp"),
    analyticsSection: 'drafts',
    popularHrefs: [H.templates, H.templates, H.templates, H.templates],
  },
  {
    id: 'dictionary',
    href: H.legalDictionary,
    imageSrc: assetUrl("home/library-dict.webp"),
    analyticsSection: 'dictionary',
    popularHrefs: [H.legalDictionary, H.legalDictionary, H.legalDictionary, H.legalDictionary],
  },
];

export const LIBRARY_ASK_HREF = '/chat';
