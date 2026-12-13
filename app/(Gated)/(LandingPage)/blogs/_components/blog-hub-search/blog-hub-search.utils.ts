import type { BlogSearchEntry } from "../../_content/blog-posts/blog-posts.types";

export const searchBlogPosts = (entries: BlogSearchEntry[], query: string): BlogSearchEntry[] => {
  const needle = query.trim().toLowerCase();
  if (!needle) return [];
  return entries.filter((entry) => `${entry.title} ${entry.description} ${entry.categoryTitle}`.toLowerCase().includes(needle));
};
