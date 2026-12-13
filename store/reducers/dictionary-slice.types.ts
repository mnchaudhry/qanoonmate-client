import type { DictionaryTerm } from "@/store/types/api.types";

export interface DictionaryState {
  terms: DictionaryTerm[];
  term: DictionaryTerm | null;
  loading: boolean;
  error: string | null;
  totalCount: number;
  currentPage: number;
  totalPages: number;
}
