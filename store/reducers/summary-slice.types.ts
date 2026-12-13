import type { Summary } from "@/store/types/api.types";

export interface SummaryStats {
  total: number;
  completed: number;
  processing: number;
  failed: number;
  avgCompressionRatio: number;
  totalOriginalLength: number;
  totalSummaryLength: number;
}

export interface SummaryProgress {
  stage: string;
  message: string;
  progress: number;
  summaryId?: string;
  metadata?: any;
}

export interface SummaryState {
  summaries: Summary[];
  currentSummary: Summary | null;
  stats: SummaryStats | null;
  loading: boolean;
  error: string | null;
  uploadProgress: number;
  processingSummaries: string[];
  progress: number;
  streamingSummary: string;
}
