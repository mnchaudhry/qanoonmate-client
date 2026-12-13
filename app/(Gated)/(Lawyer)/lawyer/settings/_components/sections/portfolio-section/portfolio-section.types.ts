export interface NotableCase {
  id: string;
  title: string;
  description: string;
  outcome: string;
  year: number;
  category: string;
}

export interface Publication {
  id: string;
  title: string;
  journal: string;
  year: number;
  url?: string;
}

export interface AwardItem {
  id: string;
  title: string;
  organization: string;
  year: number;
  description: string;
}
