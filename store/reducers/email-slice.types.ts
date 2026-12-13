import type { SendEmailResponse } from "../types/email.types";

export interface EmailState {
  sending: boolean;
  lastResult: SendEmailResponse["data"] | null;
  error: string | null;
}
