import type { PaginationMeta } from "../types/api.types";
import type { CommunicationDoc } from "../types/communication.types";

export interface CommunicationState {
  items: CommunicationDoc[];
  selected: CommunicationDoc | null;
  loading: boolean;
  error: string | null;
  meta: PaginationMeta;
}
