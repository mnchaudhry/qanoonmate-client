export interface RelatedLink {
  href: string;
  title: string;
  description?: string;
  category?: string;
}

export interface LegalNavigation {
  acts?: RelatedLink[];
  caseLaws?: RelatedLink[];
  guides?: RelatedLink[];
  faqs?: RelatedLink[];
}

export interface BreadcrumbStep {
  href: string;
  label: string;
  current?: boolean;
}
