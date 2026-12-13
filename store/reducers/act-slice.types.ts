import type { Act } from "@/store/types/api.types";

export interface ActState {
  acts: Act[];
  selectedAct: Act | null;
  isLoading: boolean;
  error: string | null;
  currentPage: number;
  totalPages: number;
  totalCount: number;
}
