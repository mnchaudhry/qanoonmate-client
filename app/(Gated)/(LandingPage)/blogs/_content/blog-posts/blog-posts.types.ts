export type BlogPostImage = { src: string; alt: string; width: number; height: number };

export type BlogPostCategory = { title: string; slug: string };

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  updatedAt: string;
  category: BlogPostCategory;
  authorSlug: string;
  authorName: string;
  image: BlogPostImage;
  body: string;
};

export type BlogCategorySection = { slug: string; title: string; posts: BlogPost[] };

export type BlogSearchEntry = { slug: string; title: string; description: string; categoryTitle: string; authorName: string; href: string };
