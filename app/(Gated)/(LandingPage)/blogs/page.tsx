import type { Metadata } from "next";
import BlogHub from "./_components/blog-hub";
import { blogHubMetadata } from "./_content/blog-posts/blog-posts.utils";

export const metadata: Metadata = blogHubMetadata();

const BlogHubPage = () => <BlogHub />;

export default BlogHubPage;
