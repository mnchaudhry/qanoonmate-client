import Image from "next/image";
import Link from "next/link";
import { blogPostPath, formatBlogDate } from "../../_content/blog-posts/blog-posts.utils";
import type { BlogPost } from "../../_content/blog-posts/blog-posts.types";
import BlogHubCardMeta from "../blog-hub-card-meta";

type BlogHubFeaturedSideProps = {
  post: BlogPost;
};

const BlogHubFeaturedSide = ({ post }: BlogHubFeaturedSideProps) => (
  <article className="min-w-0 flex-1">
    <Link href={blogPostPath(post.slug)} className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-background transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring sm:flex-row">
      <div className="relative aspect-video w-full shrink-0 overflow-hidden sm:w-[45%]">
        <Image src={post.image.src} alt={post.image.alt} fill sizes="(min-width: 768px) 22vw, 45vw" className="object-cover" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1.5 p-4">
        <time dateTime={post.publishedAt} className="text-[11px] text-muted-foreground">
          {formatBlogDate(post.publishedAt)}
        </time>
        <h3 className="line-clamp-2 font-heading text-[15px] font-semibold leading-snug tracking-tight text-foreground md:text-[17px]">{post.title}</h3>
        <p className="line-clamp-2 text-[13px] leading-relaxed text-muted-foreground">{post.description}</p>
        <div className="mt-auto pt-2">
          <BlogHubCardMeta badge="Featured" authorName={post.authorName} />
        </div>
      </div>
    </Link>
  </article>
);

export default BlogHubFeaturedSide;
