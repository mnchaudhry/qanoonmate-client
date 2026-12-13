export interface SummaryStats {
  total: number;
  completed: number;
  processing: number;
  failed: number;
  avgCompressionRatio: number;
  totalOriginalLength: number;
  totalSummaryLength: number;
}
