export interface LegalSection {
  id: string;
  title: string;
  paragraphs?: string[];
  items?: string[];
}

export interface SiteLegalPageProps {
  crumb: string;
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
  contactLine: string;
}
