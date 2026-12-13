import type { PaginationMeta, WaitlistEntry } from "@/store/types/api.types";

export interface WaitlistState {
  list: WaitlistEntry[];
  selected: WaitlistEntry | null;
  isLoading: boolean;
  error: string | null;
  meta: PaginationMeta;
}
