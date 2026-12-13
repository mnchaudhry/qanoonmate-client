import { LawCategory } from '@/lib/enums';
import type { PracticeOption } from './home-lawyers.types';

export const LAWYERS_COPY = {
  eyebrow: 'Lawyers',
  title: 'Book a consultation with a lawyer',
  description: 'When you need advice on your own case, find a lawyer by practice area and city, read their profile and book a time.',
  filtersLabel: 'Practice area',
  viewProfile: 'View profile',
  findLawyer: 'Find a lawyer',
  joinPrompt: 'Are you a lawyer?',
  join: 'Join QanoonMate',
  empty: 'No lawyers are listed in this practice area yet.',
  unavailable: 'Lawyer profiles could not be loaded right now.',
};

export const PRACTICE_OPTIONS: PracticeOption[] = [
  { value: 'all', label: 'All' },
  { value: LawCategory.CRIMINAL_LAWS, label: 'Criminal' },
  { value: LawCategory.FAMILY_LAWS, label: 'Family' },
  { value: LawCategory.CIVIL_LAWS, label: 'Civil' },
  { value: LawCategory.LAND_PROPERTY_LAWS, label: 'Property' },
  { value: LawCategory.COMPANIES_LAWS, label: 'Companies' },
  { value: LawCategory.SERVICE_LAWS, label: 'Service' },
];
