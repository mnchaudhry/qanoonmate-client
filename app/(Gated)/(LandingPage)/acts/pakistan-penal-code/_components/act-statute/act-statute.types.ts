export interface ActLink {
  label: string;
  href: string;
}

export interface ActSectionLink {
  number: string;
  label: string;
  href: string;
}

export interface ActQuestion {
  question: string;
  answer: string;
}

export interface ActStatuteContent {
  path: string;
  title: string;
  description: string;
  year: string;
  mark: string;
  heading: string;
  lead: string;
  note: string;
  breadcrumbs: ActLink[];
  primary: ActLink;
  secondary: ActLink;
  sectionsTitle: string;
  sectionsLead: string;
  sections: ActSectionLink[];
  aside: string;
  questionsTitle: string;
  questions: ActQuestion[];
}
