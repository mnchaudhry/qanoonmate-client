export interface NotableCase {
  title: string;
  description: string;
  outcome: string;
  year: number;
  anonymized: boolean;
}

export interface Publication {
  title: string;
  type: string;
  publisher?: string;
  year: number;
}

export interface Award {
  title: string;
  organization: string;
  year: number;
  description?: string;
}

export interface CaseStudy {
  title: string;
  challenge: string;
  solution: string;
  outcome: string;
  anonymized: boolean;
}
