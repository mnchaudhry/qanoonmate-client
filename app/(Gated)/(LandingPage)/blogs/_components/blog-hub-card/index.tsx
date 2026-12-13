import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "../../_content/blog-posts/blog-posts.types";
import { blogPostPath, formatBlogDate, readingTimeMinutes } from "../../_content/blog-posts/blog-posts.utils";

const BlogHubCard = ({ post }: { post: BlogPost }) => (
  <Link href={blogPostPath(post.slug)} className="group flex h-fit flex-col gap-4">
    <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-2xl bg-secondary">
      <Image src={post.image.src} alt={post.image.alt} fill sizes="(min-width: 1024px) 640px, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
    </div>
    <div className="flex min-w-0 flex-1 flex-col gap-1.5">
      <p className="text-sm text-muted-foreground">
        <time dateTime={post.publishedAt}>{formatBlogDate(post.publishedAt)}</time> · {readingTimeMinutes(post.body)} min read
      </p>
      <h3 className="line-clamp-2 text-balance text-lg font-medium leading-snug tracking-tight text-foreground">{post.title}</h3>
    </div>
  </Link>
);

export default BlogHubCard;
