import type { PaginationMeta } from "../types/api.types";
import type { IUser } from "../types/user.types";

export interface UserState {
  users: IUser[];
  currentUser: IUser | null;
  loading: boolean;
  error: string | null;
  searchResults: IUser[];
  meta: PaginationMeta;
}
