import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { BLOG_HUB_PATH } from "../../_content/blog-posts/blog-posts.constants";
import type { BlogPost } from "../../_content/blog-posts/blog-posts.types";
import { formatBlogDate, readingTimeMinutes } from "../../_content/blog-posts/blog-posts.utils";

type BlogHeaderProps = {
  post: BlogPost;
};

const BlogHeader = ({ post }: BlogHeaderProps) => {
  const minutes = readingTimeMinutes(post.body);

  return (
    <header className="mx-auto w-full max-w-6xl px-4 pt-28 md:px-6 md:pt-32">
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
          <li>
            <Link href={BLOG_HUB_PATH} className="hover:text-foreground">
              Blog
            </Link>
          </li>
          <li aria-hidden className="flex items-center">
            <ChevronRight className="size-3.5" />
          </li>
          <li>
            <span aria-current="page" className="text-foreground">
              {post.title}
            </span>
          </li>
        </ol>
      </nav>
      <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
        <time dateTime={post.publishedAt}>{formatBlogDate(post.publishedAt)}</time>
        <span aria-hidden="true">·</span>
        <span>{minutes} min read</span>
        <span aria-hidden="true">·</span>
        <Link href={`${BLOG_HUB_PATH}#${post.category.slug}`} className="text-foreground underline-offset-4 hover:underline">
          {post.category.title}
        </Link>
      </div>
      <h1 className="mt-5 max-w-3xl font-heading text-4xl font-semibold leading-tight tracking-tight text-foreground md:text-5xl">{post.title}</h1>
      <p className="mt-7 flex items-center gap-2.5 text-sm font-medium text-foreground">
        <span className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary" aria-hidden>
          Q
        </span>
        <span>{post.authorName}</span>
      </p>
      <Image
        src={post.image.src}
        alt={post.image.alt}
        width={post.image.width}
        height={post.image.height}
        priority
        sizes="(max-width: 1152px) 100vw, 1152px"
        className="mt-10 aspect-video w-full rounded-xl border border-border object-cover"
      />
    </header>
  );
};

export default BlogHeader;
