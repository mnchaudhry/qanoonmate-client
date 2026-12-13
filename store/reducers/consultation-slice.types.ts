import type * as ConsultationApi from "../types/consultation.types";

export interface ConsultationState {
  consultations: ConsultationApi.IConsultation[];
  selectedConsultation: ConsultationApi.IConsultation | null;
  loading: boolean;
  error: string | null;
  totalCount: number;
  currentPage: number;
  totalPages: number;
  consultationStats: ConsultationApi.IConsultationStats;
}
