import type { Draft } from "@/store/types/api.types";

export interface DraftState {
  drafts: Draft[];
  selectedDraft: Draft | null;
  isLoading: boolean;
  error: string | null;
  currentPage: number;
  totalPages: number;
  totalCount: number;
}
