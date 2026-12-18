import type { z } from "zod";
import type { blogAuthorsSchema, blogCategoriesSchema, blogFrontmatterSchema } from "./blog-source.constants";

export type BlogFrontmatter = z.infer<typeof blogFrontmatterSchema>;

export type BlogAuthorSource = z.infer<typeof blogAuthorsSchema>[number];

export type BlogCategorySource = z.infer<typeof blogCategoriesSchema>[number];

export type BlogPostSource = BlogFrontmatter & { slug: string; body: string };

export type BlogSource = { posts: BlogPostSource[]; authors: BlogAuthorSource[]; categories: BlogCategorySource[] };
