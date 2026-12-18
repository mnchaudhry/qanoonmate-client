import path from "node:path";
import { z } from "zod";

export const BLOG_CONTENT_DIR = path.join(process.cwd(), "content", "blog");

export const BLOG_POSTS_DIR = path.join(BLOG_CONTENT_DIR, "posts");

export const BLOG_AUTHORS_FILE = path.join(BLOG_CONTENT_DIR, "authors.yml");

export const BLOG_CATEGORIES_FILE = path.join(BLOG_CONTENT_DIR, "categories.yml");

export const BLOG_SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const BLOG_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

export const BLOG_FRONTMATTER_PATTERN = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/;

export const BLOG_INLINE_IMAGE_PATTERN = /!\[[^\]]+\]\(asset:([^)\s]+)\)/g;

export const BLOG_ASSET_LINK_PATTERN = /\]\(asset:([^)\s]+)\)/g;

export const BLOG_INLINE_IMAGE_LIMITS = { min: 1, max: 2 };

export const BLOG_INTERNAL_POST_LINK_PATTERN = /\]\(\/blogs\/([a-z0-9-]+)\/?(?:#[^)]*)?\)/g;

const slug = z.string().regex(BLOG_SLUG_PATTERN);

const isoDate = z.string().regex(BLOG_DATE_PATTERN);

export const blogFrontmatterSchema = z
  .object({
    title: z.string().min(1),
    description: z.string().min(1),
    publishedAt: isoDate,
    updatedAt: isoDate.optional(),
    author: slug,
    category: slug,
    cluster: z.string().optional(),
    draft: z.boolean().optional(),
    image: z.object({ key: z.string().min(1), alt: z.string().min(1), width: z.number().int().positive(), height: z.number().int().positive() }).strict(),
  })
  .strict();

export const blogAuthorsSchema = z.array(z.object({ slug, name: z.string().min(1), role: z.string().min(1), avatar: z.string().min(1), bio: z.string().min(1) }).strict());

export const blogCategoriesSchema = z.array(z.object({ slug, title: z.string().min(1) }).strict());
