import Link from "next/link";
import { blogPostPath, formatBlogDate } from "../../_content/blog-posts/blog-posts.utils";
import type { BlogPost } from "../../_content/blog-posts/blog-posts.types";
import BlogHubCardMeta from "../blog-hub-card-meta";

type BlogHubCardProps = {
  post: BlogPost;
  badge: string;
};

const BlogHubCard = ({ post, badge }: BlogHubCardProps) => (
  <article className="h-full">
    <Link href={blogPostPath(post.slug)} className="flex h-full flex-col gap-2 rounded-lg border border-border bg-background p-4 transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
      <time dateTime={post.publishedAt} className="text-[11px] text-muted-foreground">
        {formatBlogDate(post.publishedAt)}
      </time>
      <h3 className="font-heading text-lg font-semibold leading-snug tracking-tight text-foreground">{post.title}</h3>
      <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">{post.description}</p>
      <div className="mt-auto pt-3">
        <BlogHubCardMeta badge={badge} authorName={post.authorName} />
      </div>
    </Link>
  </article>
);

export default BlogHubCard;
