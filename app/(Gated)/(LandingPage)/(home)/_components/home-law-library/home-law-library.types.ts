export type LibraryCollectionId = 'acts' | 'case-laws' | 'guides' | 'templates' | 'dictionary';

export type LibraryAnalyticsSection = 'acts' | 'case-laws' | 'dictionary' | 'drafts' | 'guides' | 'all';

export interface LibraryCollection {
  id: LibraryCollectionId;
  href: string;
  imageSrc: string;
  analyticsSection: LibraryAnalyticsSection;
  popularHrefs: string[];
}

export interface LibraryDetailRow {
  label: string;
  text: string;
}

export interface LibraryCollectionCopy {
  title: string;
  navLabel: string;
  imageAlt: string;
  rows: LibraryDetailRow[];
  popularLabel: string;
  popular: string[];
  browse: string;
}

export interface LibraryNavProps {
  activeId: LibraryCollectionId;
  onSelect: (id: LibraryCollectionId) => void;
}

export interface LibraryCardProps {
  collection: LibraryCollection;
  index: number;
  total: number;
  cardRef: (node: HTMLElement | null) => void;
  onLinkClick: (categoryKey: LibraryCollectionId, title: string, destination: string) => void;
}
