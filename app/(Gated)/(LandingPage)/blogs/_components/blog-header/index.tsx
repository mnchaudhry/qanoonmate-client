import { ChevronRight } from "lucide-react";
import Image from "next/image";
import { blogAuthorPath, getBlogAuthor } from "../../_content/blog-authors/blog-authors.utils";
import Link from "next/link";
import { BLOG_HUB_PATH } from "../../_content/blog-posts/blog-posts.constants";
import type { BlogPost } from "../../_content/blog-posts/blog-posts.types";
import { formatBlogDate, readingTimeMinutes } from "../../_content/blog-posts/blog-posts.utils";
import { assetUrl } from "@/lib/assets";

const BlogHeader = ({ post }: { post: BlogPost }) => (
  <header className="bg-background px-4 pb-10 pt-24 md:px-6 md:pb-12 md:pt-28">
    <div className="mx-auto flex max-w-6xl flex-col gap-10">
      <nav aria-label="Breadcrumb">
        <ol className="flex min-w-0 items-center gap-1.5 text-sm text-muted-foreground">
          <li className="shrink-0">
            <Link href="/" className="hover:text-foreground">
              Home
            </Link>
          </li>
          <li aria-hidden className="flex shrink-0 items-center">
            <ChevronRight className="size-3.5" />
          </li>
          <li className="shrink-0">
            <Link href={BLOG_HUB_PATH} className="hover:text-foreground">
              Blog
            </Link>
          </li>
          <li aria-hidden className="flex shrink-0 items-center">
            <ChevronRight className="size-3.5" />
          </li>
          <li className="min-w-0">
            <span aria-current="page" className="block truncate text-foreground">
              {post.title}
            </span>
          </li>
        </ol>
      </nav>
      <div className="flex max-w-4xl flex-col gap-6">
        <h1 className="text-balance text-4xl font-medium leading-[1.1] tracking-tight text-foreground sm:text-5xl md:text-6xl">{post.title}</h1>
        <div className="flex items-center gap-3">
          <span className="relative size-10 shrink-0 overflow-hidden rounded-full border border-border bg-background">
            <Image src={getBlogAuthor(post.authorSlug)?.avatar ?? assetUrl("brand/mini-logo.png")} alt="" fill sizes="40px" className="object-cover" />
          </span>
          <p className="text-sm text-muted-foreground">
            <Link href={blogAuthorPath(post.authorSlug)} className="font-medium text-foreground underline-offset-4 hover:underline">{post.authorName}</Link> · Updated <time dateTime={post.publishedAt}>{formatBlogDate(post.publishedAt)}</time> · {readingTimeMinutes(post.body)} min read
          </p>
        </div>
      </div>
      <div className="relative aspect-video overflow-hidden rounded-2xl bg-secondary md:aspect-[21/9]">
        <Image src={post.image.src} alt={post.image.alt} fill priority sizes="(min-width: 1152px) 1152px, 100vw" className="object-cover" />
      </div>
    </div>
  </header>
);

export default BlogHeader;
