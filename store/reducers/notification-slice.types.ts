import type { GetNotificationsRequest, Notification, PaginationMeta } from "../types/api.types";

export interface NotificationState {
  notifications: Notification[];
  unreadCount: number;
  loading: boolean;
  error: string | null;
  isInitialLoaded: boolean;
  lastFetched: number | null;
  meta?: PaginationMeta;
  filters?: GetNotificationsRequest;
}
