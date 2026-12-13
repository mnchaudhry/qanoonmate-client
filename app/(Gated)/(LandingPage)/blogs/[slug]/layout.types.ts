export interface BlogMeta {
  title: string;
  summary?: string;
  featuredImage?: string;
  author?: { name: string };
  createdAt: string;
  category?: string;
}
