import type { LucideIcon } from 'lucide-react';

export type SummaryModeId = 'act' | 'case' | 'document' | 'topic';

export interface SummaryMode {
  id: SummaryModeId;
  icon: LucideIcon;
}

export interface SummaryRow {
  label: string;
  text: string;
}

export interface SummaryModeCopy {
  tab: string;
  sourceKind: string;
  sourceTitle: string;
  summaryRows: SummaryRow[];
  examples: string[];
}

export interface SummaryPreviewProps {
  modeId: SummaryModeId;
}
