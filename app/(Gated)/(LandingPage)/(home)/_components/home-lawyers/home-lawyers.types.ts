import type { ILawyer } from '@/store/types/lawyer.types';
import type { LawCategory } from '@/lib/enums';

export type PracticeFilter = 'all' | LawCategory;

export interface PracticeOption {
  value: PracticeFilter;
  label: string;
}

export interface LawyerCardProps {
  lawyer: ILawyer;
}
