import type { GetNewsletterSubscribersRequest, NewsletterSubscriber, PaginationMeta } from "@/store/types/api.types";

export interface NewsletterState {
  list: NewsletterSubscriber[];
  selected: NewsletterSubscriber | null;
  isLoading: boolean;
  error: string | null;
  meta: PaginationMeta;
  params: GetNewsletterSubscribersRequest;
}
