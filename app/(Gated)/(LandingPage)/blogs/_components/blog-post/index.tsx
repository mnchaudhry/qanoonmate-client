import StructuredData from "@/components/structured-data";
import { blogBreadcrumbStructuredData, blogPostPath, blogPostStructuredData } from "../../_content/blog-posts/blog-posts.utils";
import type { BlogPost } from "../../_content/blog-posts/blog-posts.types";
import BlogBody from "../blog-body";
import BlogHeader from "../blog-header";
import RelatedBlogs from "../related-blogs";

type BlogPostViewProps = {
  post: BlogPost;
  related: BlogPost[];
};

const BlogPostView = ({ post, related }: BlogPostViewProps) => (
  <div className="bg-background">
    <StructuredData data={blogPostStructuredData(post)} />
    <StructuredData data={blogBreadcrumbStructuredData({ name: post.title, path: blogPostPath(post.slug) })} />
    <article>
      <BlogHeader post={post} />
      <BlogBody markdown={post.body} />
    </article>
    <RelatedBlogs posts={related} />
  </div>
);

export default BlogPostView;
