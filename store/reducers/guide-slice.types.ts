import type { LegalGuide } from "@/store/types/api.types";

export interface GuideState {
  guides: LegalGuide[];
  guide: LegalGuide | null;
  loading: boolean;
  error: string | null;
  totalCount: number;
  currentPage: number;
  totalPages: number;
}
