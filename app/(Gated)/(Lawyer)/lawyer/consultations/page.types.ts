export interface Filters {
  status: string;
  type: string;
  mode: string;
  dateRange: { start: string; end: string };
  search: string;
}

export interface IConsultationStats {
  pending: number;
  scheduled: number;
  completed: number;
  cancelled: number;
  total: number;
  totalRevenue: number;
  averageRating: number;
  upcomingToday: number;
}
