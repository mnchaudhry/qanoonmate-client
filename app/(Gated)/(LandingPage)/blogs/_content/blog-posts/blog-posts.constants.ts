import type { BlogPostCategory, BlogPostImage, BlogPostSlug } from "./blog-posts.types";
import { assetUrl } from "@/lib/assets";

export const BLOG_AUTHOR_NAME = "QanoonMate";

export const BLOG_HUB_PATH = "/blogs";

export const BLOG_POST_ORDER: BlogPostSlug[] = ["what-is-an-fir", "haq-mehr"];

export const BLOG_POST_META: Record<BlogPostSlug, { publishedAt: string; authorSlug: string; category: BlogPostCategory; image: BlogPostImage }> = {
  "what-is-an-fir": {
    publishedAt: "2026-12-01",
    authorSlug: "ahmed-raza",
    category: { title: "Criminal law", slug: "criminal-law" },
    image: {
      src: assetUrl("home/blog-fir.webp"),
      alt: "A police station desk at night with a register open and an application being handed over",
      width: 1200,
      height: 670,
    },
  },
  "haq-mehr": {
    publishedAt: "2026-12-01",
    authorSlug: "hira-khan",
    category: { title: "Marriage", slug: "marriage" },
    image: {
      src: assetUrl("home/blog-mehr.webp"),
      alt: "A red dupatta, a ring box, flower garlands and a marriage document on silk",
      width: 1200,
      height: 670,
    },
  },
};
