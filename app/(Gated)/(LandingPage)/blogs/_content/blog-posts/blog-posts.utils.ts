import type { Metadata } from "next";
import { BLOG_HUB_DESCRIPTION, BLOG_HUB_TITLE } from "../../_components/blog-hub-hero/blog-hub-hero.copy";
import { BLOG_AUTHOR_NAME, BLOG_HUB_PATH, BLOG_POST_META, BLOG_POST_ORDER } from "./blog-posts.constants";
import { BLOG_AUTHORS } from "../blog-authors/blog-authors.copy";
import { BLOG_POST_COPY } from "./blog-posts.copy";
import type { BlogCategorySection, BlogPost, BlogPostSlug, BlogSearchEntry } from "./blog-posts.types";
import { assetUrl } from "@/lib/assets";

const siteBase = () => (process.env.NEXT_PUBLIC_BASE_URL || "https://qanoonmate.com").replace(/\/$/, "");

const posts: BlogPost[] = BLOG_POST_ORDER.map((slug) => {
  const meta = BLOG_POST_META[slug];
  const copy = BLOG_POST_COPY[slug];
  return {
    slug,
    title: copy.title,
    description: copy.description,
    publishedAt: meta.publishedAt,
    category: meta.category,
    authorSlug: meta.authorSlug,
    authorName: BLOG_AUTHORS.find((author) => author.slug === meta.authorSlug)?.name ?? BLOG_AUTHOR_NAME,
    image: meta.image,
    body: copy.body,
  };
});

export const getBlogPosts = (): BlogPost[] => posts;

export const getBlogPost = (slug: string): BlogPost | undefined => posts.find((post) => post.slug === slug);

export const getBlogCategories = (): BlogCategorySection[] => {
  const sections: BlogCategorySection[] = [];
  for (const post of posts) {
    const existing = sections.find((section) => section.slug === post.category.slug);
    if (existing) {
      existing.posts.push(post);
      continue;
    }
    sections.push({ slug: post.category.slug, title: post.category.title, posts: [post] });
  }
  return sections;
};

export const relatedBlogPosts = (slug: string): BlogPost[] => posts.filter((post) => post.slug !== slug);

export const toSearchEntries = (source: BlogPost[] = posts): BlogSearchEntry[] =>
  source.map((post) => ({
    slug: post.slug,
    title: post.title,
    description: post.description,
    categoryTitle: post.category.title,
    authorName: post.authorName,
    href: `${BLOG_HUB_PATH}/${post.slug}`,
  }));

export const readingTimeMinutes = (markdown: string): number => {
  const words = markdown.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
};

export const formatBlogDate = (isoDate: string): string =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${isoDate}T00:00:00.000Z`));

export const blogPostPath = (slug: BlogPostSlug | string) => `${BLOG_HUB_PATH}/${slug}`;

const absoluteUrl = (path: string) => `${siteBase()}${path.startsWith("/") ? path : `/${path}`}`;

export const blogHubMetadata = (): Metadata => {
  const image = posts[0]?.image;
  return {
    title: BLOG_HUB_TITLE,
    description: BLOG_HUB_DESCRIPTION,
    alternates: { canonical: BLOG_HUB_PATH },
    openGraph: {
      title: BLOG_HUB_TITLE,
      description: BLOG_HUB_DESCRIPTION,
      url: BLOG_HUB_PATH,
      siteName: BLOG_AUTHOR_NAME,
      locale: "en_US",
      type: "website",
      images: image ? [{ url: image.src, width: image.width, height: image.height, alt: image.alt }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: BLOG_HUB_TITLE,
      description: BLOG_HUB_DESCRIPTION,
      images: image ? [image.src] : undefined,
    },
  };
};

export const blogPostMetadata = (post: BlogPost): Metadata => {
  const path = blogPostPath(post.slug);
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: path },
    authors: [{ name: post.authorName }],
    openGraph: {
      title: post.title,
      description: post.description,
      url: path,
      siteName: BLOG_AUTHOR_NAME,
      locale: "en_US",
      type: "article",
      publishedTime: `${post.publishedAt}T00:00:00.000Z`,
      modifiedTime: `${post.publishedAt}T00:00:00.000Z`,
      authors: [post.authorName],
      images: [{ url: post.image.src, width: post.image.width, height: post.image.height, alt: post.image.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [post.image.src],
    },
  };
};

export const blogHubStructuredData = () => ({
  "@type": "Blog",
  name: BLOG_HUB_TITLE,
  description: BLOG_HUB_DESCRIPTION,
  url: absoluteUrl(BLOG_HUB_PATH),
});

export const blogBreadcrumbStructuredData = (crumb?: { name: string; path: string }) => ({
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${siteBase()}/` },
    { "@type": "ListItem", position: 2, name: "Blog", item: absoluteUrl(BLOG_HUB_PATH) },
    ...(crumb ? [{ "@type": "ListItem", position: 3, name: crumb.name, item: absoluteUrl(crumb.path) }] : []),
  ],
});

export const blogPostStructuredData = (post: BlogPost) => {
  const url = absoluteUrl(blogPostPath(post.slug));
  return {
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    image: absoluteUrl(post.image.src),
    datePublished: `${post.publishedAt}T00:00:00.000Z`,
    dateModified: `${post.publishedAt}T00:00:00.000Z`,
    author: { "@type": "Person", name: post.authorName, url: absoluteUrl(`/blogs/author/${post.authorSlug}`) },
    publisher: {
      "@type": "Organization",
      name: BLOG_AUTHOR_NAME,
      logo: { "@type": "ImageObject", url: assetUrl("brand/logo.png") },
    },
    mainEntityOfPage: url,
  };
};
