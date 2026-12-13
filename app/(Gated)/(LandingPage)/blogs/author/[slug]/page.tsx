import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogAuthorPage from "../../_components/blog-author-page";
import { blogAuthorMetadata, getBlogAuthor, getBlogAuthors } from "../../_content/blog-authors/blog-authors.utils";
import type { BlogAuthorRouteProps } from "./page.types";

export const dynamicParams = false;

export const generateStaticParams = () => getBlogAuthors().map((author) => ({ slug: author.slug }));

export const generateMetadata = async ({ params }: BlogAuthorRouteProps): Promise<Metadata> => {
  const { slug } = await params;
  return blogAuthorMetadata(slug);
};

const BlogAuthorRoute = async ({ params }: BlogAuthorRouteProps) => {
  const { slug } = await params;
  const author = getBlogAuthor(slug);
  if (!author) notFound();
  return <BlogAuthorPage author={author} />;
};

export default BlogAuthorRoute;
