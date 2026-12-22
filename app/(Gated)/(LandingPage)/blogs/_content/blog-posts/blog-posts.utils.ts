import type { Metadata } from "next";
import { assetUrl } from "@/lib/assets";
import { siteTitle } from "@/lib/site-metadata";
import { BLOG_HUB_DESCRIPTION, BLOG_HUB_TITLE } from "../../_components/blog-hub-hero/blog-hub-hero.copy";
import { loadBlogSource } from "../blog-source";
import { resolveInlineImages } from "../blog-source/blog-source.utils";
import { BLOG_AUTHOR_NAME, BLOG_HUB_PATH } from "./blog-posts.constants";
import type { BlogCategorySection, BlogPost, BlogSearchEntry } from "./blog-posts.types";

const siteBase = () => (process.env.NEXT_PUBLIC_BASE_URL || "https://qanoonmate.com").replace(/\/$/, "");

const loadPosts = (): BlogPost[] => {
  const source = loadBlogSource();
  return source.posts.map((post) => ({
    slug: post.slug,
    title: post.title,
    description: post.description,
    publishedAt: post.publishedAt,
    updatedAt: post.updatedAt ?? post.publishedAt,
    category: { slug: post.category, title: source.categories.find((category) => category.slug === post.category)?.title ?? post.category },
    authorSlug: post.author,
    authorName: source.authors.find((author) => author.slug === post.author)?.name ?? BLOG_AUTHOR_NAME,
    image: { src: assetUrl(post.image.key), alt: post.image.alt, width: post.image.width, height: post.image.height },
    body: resolveInlineImages(post.body, assetUrl),
  }));
};

export const getBlogPosts = (): BlogPost[] => loadPosts();

export const getBlogPost = (slug: string): BlogPost | undefined => loadPosts().find((post) => post.slug === slug);

export const getBlogCategories = (): BlogCategorySection[] => {
  const sections: BlogCategorySection[] = [];
  for (const post of loadPosts()) {
    const existing = sections.find((section) => section.slug === post.category.slug);
    if (existing) {
      existing.posts.push(post);
      continue;
    }
    sections.push({ slug: post.category.slug, title: post.category.title, posts: [post] });
  }
  return sections;
};

export const relatedBlogPosts = (slug: string): BlogPost[] => loadPosts().filter((post) => post.slug !== slug);

export const toSearchEntries = (source: BlogPost[] = loadPosts()): BlogSearchEntry[] =>
  source.map((post) => ({ slug: post.slug, title: post.title, description: post.description, categoryTitle: post.category.title, authorName: post.authorName, href: `${BLOG_HUB_PATH}/${post.slug}` }));

export const readingTimeMinutes = (markdown: string): number => {
  const words = markdown.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
};

export const formatBlogDate = (isoDate: string): string =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${isoDate}T00:00:00.000Z`));

export const blogPostPath = (slug: string) => `${BLOG_HUB_PATH}/${slug}`;

export const publishedBlogLinks = <T extends { href: string }>(links: T[]): T[] => {
  const published = new Set(loadPosts().map((post) => blogPostPath(post.slug)));
  return links.filter((link) => published.has(link.href));
};

const absoluteUrl = (path: string) => (/^https?:\/\//.test(path) ? path : `${siteBase()}${path.startsWith("/") ? path : `/${path}`}`);

export const blogHubMetadata = (): Metadata => {
  const image = loadPosts()[0]?.image;
  return {
    title: siteTitle(BLOG_HUB_TITLE),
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
    twitter: { card: "summary_large_image", title: BLOG_HUB_TITLE, description: BLOG_HUB_DESCRIPTION, images: image ? [image.src] : undefined },
  };
};

export const blogPostMetadata = (post: BlogPost): Metadata => {
  const path = blogPostPath(post.slug);
  return {
    title: siteTitle(post.title),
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
      modifiedTime: `${post.updatedAt}T00:00:00.000Z`,
      authors: [post.authorName],
      images: [{ url: post.image.src, width: post.image.width, height: post.image.height, alt: post.image.alt }],
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.description, images: [post.image.src] },
  };
};

export const blogHubStructuredData = () => ({ "@type": "Blog", name: BLOG_HUB_TITLE, description: BLOG_HUB_DESCRIPTION, url: absoluteUrl(BLOG_HUB_PATH) });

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
    dateModified: `${post.updatedAt}T00:00:00.000Z`,
    author: { "@type": "Person", name: post.authorName, url: absoluteUrl(`/blogs/author/${post.authorSlug}`) },
    publisher: { "@type": "Organization", name: BLOG_AUTHOR_NAME, logo: { "@type": "ImageObject", url: assetUrl("brand/logo.png") } },
    mainEntityOfPage: url,
  };
};
