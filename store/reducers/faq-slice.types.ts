import type { FaqEntry } from "@/store/types/api.types";

export interface FaqState {
  faqs: FaqEntry[];
  faq: FaqEntry | null;
  loading: boolean;
  error: string | null;
  totalCount: number;
  currentPage: number;
  totalPages: number;
}
