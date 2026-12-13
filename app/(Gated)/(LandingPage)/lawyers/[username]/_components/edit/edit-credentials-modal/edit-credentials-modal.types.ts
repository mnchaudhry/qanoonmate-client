export interface Education {
  degree: string;
  institution: string;
  field?: string;
  year: number;
  honors?: string;
}

export interface WorkHistory {
  position: string;
  organization: string;
  startDate: Date;
  endDate?: Date;
  description: string;
}
