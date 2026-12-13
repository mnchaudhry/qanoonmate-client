import type { PaginationMeta } from "../types/api.types";
import type { IClient } from "../types/client.types";
import type * as LawyerAPI from "../types/lawyer.types";

export interface LawyerState {
  lawyers: LawyerAPI.ILawyer[];
  selectedLawyer: LawyerAPI.ILawyer | null;
  similarLawyers: LawyerAPI.ILawyer[];
  isLoading: boolean;
  error: string | null;
  meta: PaginationMeta;
  clients: IClient[];
  logs?: any[];
  dashboardStats: LawyerAPI.GetDashboardStatsResponse["data"] | null;
  statsLoading: boolean;
  statsError: string | null;
  activities: LawyerAPI.ActivityLog[];
  activitiesLoading: boolean;
  activitiesError: string | null;
}
