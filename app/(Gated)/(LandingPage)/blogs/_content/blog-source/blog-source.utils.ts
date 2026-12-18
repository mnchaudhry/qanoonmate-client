import fs from "node:fs";
import path from "node:path";
import yaml from "js-yaml";
import {
  BLOG_ASSET_LINK_PATTERN,
  BLOG_FRONTMATTER_PATTERN,
  BLOG_INLINE_IMAGE_LIMITS,
  BLOG_INLINE_IMAGE_PATTERN,
  BLOG_INTERNAL_POST_LINK_PATTERN,
  BLOG_POSTS_DIR,
  BLOG_SLUG_PATTERN,
  blogFrontmatterSchema,
} from "./blog-source.constants";
import type { z } from "zod";
import type { BlogAuthorSource, BlogCategorySource, BlogPostSource } from "./blog-source.types";

const parseYaml = (text: string) => yaml.load(text, { schema: yaml.JSON_SCHEMA });

export const readYamlFile = <T>(file: string, schema: z.ZodType<T>): T => {
  const result = schema.safeParse(parseYaml(fs.readFileSync(file, "utf8")));
  if (!result.success) throw new Error(`Blog content: ${path.basename(file)} is invalid. ${result.error.message}`);
  return result.data;
};

const readPostFile = (fileName: string): BlogPostSource => {
  const slug = fileName.replace(/\.md$/, "");
  if (!BLOG_SLUG_PATTERN.test(slug)) throw new Error(`Blog content: ${fileName} is not a valid slug (lowercase words joined by hyphens).`);
  const match = fs.readFileSync(path.join(BLOG_POSTS_DIR, fileName), "utf8").match(BLOG_FRONTMATTER_PATTERN);
  if (!match) throw new Error(`Blog content: ${fileName} has no frontmatter between --- lines.`);
  const result = blogFrontmatterSchema.safeParse(parseYaml(match[1]));
  if (!result.success) throw new Error(`Blog content: ${fileName} frontmatter is invalid. ${result.error.message}`);
  return { ...result.data, slug, body: match[2].trim() };
};

export const readPostFiles = (): BlogPostSource[] =>
  fs
    .readdirSync(BLOG_POSTS_DIR)
    .filter((fileName) => fileName.endsWith(".md"))
    .map(readPostFile);

const inlineImageCount = (body: string) => Array.from(body.matchAll(BLOG_INLINE_IMAGE_PATTERN)).length;

const inlineImageErrors = (post: BlogPostSource) => {
  const count = inlineImageCount(post.body);
  if (count >= BLOG_INLINE_IMAGE_LIMITS.min && count <= BLOG_INLINE_IMAGE_LIMITS.max) return [];
  return [`${post.slug}: has ${count} inline images; needs ${BLOG_INLINE_IMAGE_LIMITS.min} or ${BLOG_INLINE_IMAGE_LIMITS.max} written as ![alt](asset:blog/${post.slug}/<name>.webp)`];
};

export const resolveInlineImages = (body: string, toUrl: (key: string) => string) => body.replace(BLOG_ASSET_LINK_PATTERN, (_match, key: string) => `](${toUrl(key)})`);

const linkedPostSlugs = (body: string) => Array.from(body.matchAll(BLOG_INTERNAL_POST_LINK_PATTERN), (match) => match[1]);

export const validatePosts = (posts: BlogPostSource[], authors: BlogAuthorSource[], categories: BlogCategorySource[]) => {
  const liveSlugs = new Set(posts.map((post) => post.slug));
  const authorSlugs = new Set(authors.map((author) => author.slug));
  const categorySlugs = new Set(categories.map((category) => category.slug));
  const errors = posts.flatMap((post) => [
    ...(authorSlugs.has(post.author) ? [] : [`${post.slug}: author "${post.author}" is not in authors.yml`]),
    ...(categorySlugs.has(post.category) ? [] : [`${post.slug}: category "${post.category}" is not in categories.yml`]),
    ...inlineImageErrors(post),
    ...linkedPostSlugs(post.body)
      .filter((linked) => !liveSlugs.has(linked))
      .map((linked) => `${post.slug}: links to /blogs/${linked}, which is not a live post`),
  ]);
  if (errors.length) throw new Error(`Blog content is invalid:\n${errors.join("\n")}`);
};

export const byNewest = (a: BlogPostSource, b: BlogPostSource) => b.publishedAt.localeCompare(a.publishedAt) || a.slug.localeCompare(b.slug);
