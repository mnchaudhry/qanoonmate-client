import { BLOG_AUTHORS_FILE, BLOG_CATEGORIES_FILE, blogAuthorsSchema, blogCategoriesSchema } from "./blog-source.constants";
import type { BlogSource } from "./blog-source.types";
import { byNewest, readPostFiles, readYamlFile, validatePosts } from "./blog-source.utils";

let cached: BlogSource | undefined;

export const loadBlogSource = (): BlogSource => {
  if (cached && process.env.NODE_ENV === "production") return cached;
  const authors = readYamlFile(BLOG_AUTHORS_FILE, blogAuthorsSchema);
  const categories = readYamlFile(BLOG_CATEGORIES_FILE, blogCategoriesSchema);
  const posts = readPostFiles()
    .filter((post) => !post.draft)
    .sort(byNewest);
  validatePosts(posts, authors, categories);
  cached = { posts, authors, categories };
  return cached;
};
