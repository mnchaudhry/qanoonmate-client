import StructuredData from "@/components/structured-data";
import type { BlogPost } from "../../_content/blog-posts/blog-posts.types";
import { blogBreadcrumbStructuredData, blogPostPath, blogPostStructuredData } from "../../_content/blog-posts/blog-posts.utils";
import BlogBody from "../blog-body";
import BlogHeader from "../blog-header";
import RelatedBlogs from "../related-blogs";

const BlogPostView = ({ post, related }: { post: BlogPost; related: BlogPost[] }) => (
  <div className="bg-background">
    <StructuredData data={blogPostStructuredData(post)} />
    <StructuredData data={blogBreadcrumbStructuredData({ name: post.title, path: blogPostPath(post.slug) })} />
    <BlogHeader post={post} />
    <BlogBody markdown={post.body} authorSlug={post.authorSlug} />
    <RelatedBlogs posts={related} />
  </div>
);

export default BlogPostView;
