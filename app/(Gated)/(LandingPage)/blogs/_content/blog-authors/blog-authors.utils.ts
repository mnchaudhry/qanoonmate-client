import type { Metadata } from "next";
import { getBlogPosts } from "../blog-posts/blog-posts.utils";
import { loadBlogSource } from "../blog-source";
import type { BlogAuthorProfile } from "./blog-authors.types";
import { assetUrl } from "@/lib/assets";

const loadAuthors = (): BlogAuthorProfile[] => loadBlogSource().authors.map((author) => ({ ...author, avatar: assetUrl(author.avatar) }));

export const BLOG_AUTHOR_BASE_PATH = "/blogs/author";

export const getBlogAuthor = (slug: string) => loadAuthors().find((author) => author.slug === slug);

export const getBlogAuthors = () => loadAuthors();

export const blogAuthorPath = (slug: string) => `${BLOG_AUTHOR_BASE_PATH}/${slug}`;

export const blogPostsByAuthor = (slug: string) => getBlogPosts().filter((post) => post.authorSlug === slug);

export const blogAuthorMetadata = (slug: string): Metadata => {
  const author = getBlogAuthor(slug);
  if (!author) return {};
  const title = `${author.name}, ${author.role.toLowerCase()} at QanoonMate`;
  const description = author.bio;
  const url = `https://qanoonmate.com${blogAuthorPath(author.slug)}`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, type: "profile" }, twitter: { card: "summary", title, description } };
};

export const blogAuthorStructuredData = (slug: string) => {
  const author = getBlogAuthor(slug);
  if (!author) return null;
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: {
      "@type": "Person",
      name: author.name,
      jobTitle: author.role,
      description: author.bio,
      image: `https://qanoonmate.com${author.avatar}`,
      worksFor: { "@type": "Organization", name: "QanoonMate" },
    },
  };
};
