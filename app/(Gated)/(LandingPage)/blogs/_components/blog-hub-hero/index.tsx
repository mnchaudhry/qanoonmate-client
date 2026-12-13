import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { BLOG_HUB_PATH } from "../../_content/blog-posts/blog-posts.constants";
import type { BlogPost } from "../../_content/blog-posts/blog-posts.types";
import { blogPostPath, formatBlogDate, readingTimeMinutes } from "../../_content/blog-posts/blog-posts.utils";
import { BLOG_HUB_TOP_ANCHOR_ID } from "./blog-hub-hero.constants";
import { BLOG_HUB_TITLE } from "./blog-hub-hero.copy";

const BlogHubHero = ({ featured }: { featured?: BlogPost }) => (
  <section id={BLOG_HUB_TOP_ANCHOR_ID} className="bg-background px-4 pb-12 pt-24 md:px-6 md:pb-14 md:pt-28">
    <div className="mx-auto flex max-w-6xl flex-col gap-10">
      <nav aria-label="Breadcrumb">
        <ol className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <li>
            <Link href="/" className="hover:text-foreground">
              Home
            </Link>
          </li>
          <li aria-hidden className="flex items-center">
            <ChevronRight className="size-3.5" />
          </li>
          <li>
            <span aria-current="page" className="text-foreground">
              Blog
            </span>
          </li>
        </ol>
      </nav>
      <h1 className="sr-only">{BLOG_HUB_TITLE}</h1>
      {featured && (
        <Link href={blogPostPath(featured.slug)} className="group grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-secondary lg:col-span-7">
            <Image src={featured.image.src} alt={featured.image.alt} fill priority sizes="(min-width: 1024px) 640px, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-col gap-4 lg:col-span-5">
            <span className="w-fit rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">{featured.category.title}</span>
            <h2 className="text-balance text-3xl font-medium leading-tight tracking-tight text-foreground md:text-4xl">{featured.title}</h2>
            <p className="line-clamp-3 text-base leading-relaxed text-muted-foreground md:text-lg">{featured.description}</p>
            <p className="text-sm text-muted-foreground">
              <time dateTime={featured.publishedAt}>{formatBlogDate(featured.publishedAt)}</time> · {readingTimeMinutes(featured.body)} min read
            </p>
          </div>
        </Link>
      )}
    </div>
  </section>
);

export default BlogHubHero;
