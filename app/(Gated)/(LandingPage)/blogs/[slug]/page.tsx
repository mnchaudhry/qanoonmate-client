import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogPostView from "../_components/blog-post";
import { blogPostMetadata, getBlogPost, getBlogPosts, relatedBlogPosts } from "../_content/blog-posts/blog-posts.utils";
import type { BlogPostPageProps } from "./page.types";

export const dynamicParams = false;

export const generateStaticParams = () => getBlogPosts().map((post) => ({ slug: post.slug }));

export const generateMetadata = async ({ params }: BlogPostPageProps): Promise<Metadata> => {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  return blogPostMetadata(post);
};

const BlogPostPage = async ({ params }: BlogPostPageProps) => {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();
  return <BlogPostView post={post} related={relatedBlogPosts(slug)} />;
};

export default BlogPostPage;
