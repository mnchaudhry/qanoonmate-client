import type { UserRole } from "@/lib/enums";
import type { APIResponse } from "./api.types";

export interface BetaRequestInput {
  name: string;
  email: string;
  intendedRole: UserRole;
  message?: string;
}

export type CreateBetaRequestResponse = APIResponse<{ id: string } | any>;
