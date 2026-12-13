import type { CaseLaw } from "@/store/types/api.types";

export interface CaseLawState {
  caseLaws: CaseLaw[];
  caseLaw: CaseLaw | null;
  loading: boolean;
  error: string | null;
  currentPage: number;
  totalPages: number;
  totalCount: number;
}
