import type { IClient } from "../types/client.types";
import type { ILawyer } from "../types/lawyer.types";
import type { IUser } from "../types/user.types";

export interface AuthState {
  user: IUser | IClient | ILawyer | null;
  token: string | null;
  sessionId: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  sessions: any[];
}
