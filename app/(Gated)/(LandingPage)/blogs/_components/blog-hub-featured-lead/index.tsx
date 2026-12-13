import Image from "next/image";
import Link from "next/link";
import { blogPostPath, formatBlogDate } from "../../_content/blog-posts/blog-posts.utils";
import type { BlogPost } from "../../_content/blog-posts/blog-posts.types";
import BlogHubCardMeta from "../blog-hub-card-meta";

type BlogHubFeaturedLeadProps = {
  post: BlogPost;
};

const BlogHubFeaturedLead = ({ post }: BlogHubFeaturedLeadProps) => (
  <article className="min-w-0 flex-1">
    <Link href={blogPostPath(post.slug)} className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-background transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
      <Image src={post.image.src} alt={post.image.alt} width={post.image.width} height={post.image.height} priority sizes="(min-width: 768px) 40vw, 100vw" className="aspect-video w-full object-cover" />
      <div className="flex flex-col gap-2 p-4 md:p-5">
        <time dateTime={post.publishedAt} className="text-[11px] text-muted-foreground">
          {formatBlogDate(post.publishedAt)}
        </time>
        <h3 className="font-heading text-xl font-semibold leading-snug tracking-tight text-foreground md:text-2xl">{post.title}</h3>
        <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">{post.description}</p>
        <BlogHubCardMeta badge="Featured" authorName={post.authorName} />
      </div>
    </Link>
  </article>
);

export default BlogHubFeaturedLead;
