import { BookOpen, FileText, Gavel, Lightbulb } from 'lucide-react';
import type { SummaryMode } from './home-summaries.types';

export const SUMMARY_MODES: SummaryMode[] = [
  { id: 'act', icon: BookOpen },
  { id: 'case', icon: Gavel },
  { id: 'document', icon: FileText },
  { id: 'topic', icon: Lightbulb },
];

export const SUMMARIZER_HREF = '/summarizers';

export const SOURCE_LINE_WIDTHS = ['w-full', 'w-11/12', 'w-full', 'w-10/12', 'w-full', 'w-9/12', 'w-full', 'w-11/12', 'w-8/12', 'w-full', 'w-10/12', 'w-full', 'w-7/12'];
