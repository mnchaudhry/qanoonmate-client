import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import StructuredData from "@/components/structured-data";
import { BLOG_AUTHOR_PAGE_COPY } from "../../_content/blog-authors/blog-authors.copy";
import type { BlogAuthorProfile } from "../../_content/blog-authors/blog-authors.types";
import { blogAuthorStructuredData, blogPostsByAuthor } from "../../_content/blog-authors/blog-authors.utils";
import BlogHubCard from "../blog-hub-card";

const BlogAuthorPage = ({ author }: { author: BlogAuthorProfile }) => {
  const posts = blogPostsByAuthor(author.slug);
  const structuredData = blogAuthorStructuredData(author.slug);

  return (
    <>
      {structuredData ? <StructuredData data={structuredData} /> : null}
      <section className="bg-background px-6 pb-16 pt-28 md:px-10 md:pb-20 md:pt-36">
        <div className="mx-auto flex max-w-6xl flex-col gap-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="transition-colors hover:text-foreground">{BLOG_AUTHOR_PAGE_COPY.home}</Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden />
            <Link href="/blogs" className="transition-colors hover:text-foreground">{BLOG_AUTHOR_PAGE_COPY.blog}</Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden />
            <span className="text-foreground">{author.name}</span>
          </nav>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="flex flex-col gap-6 lg:col-span-7">
              <span className="relative size-28 overflow-hidden rounded-full bg-secondary md:size-36">
                <Image src={author.avatar} alt={author.name} fill priority sizes="144px" className="object-cover" />
              </span>
              <div className="flex flex-col gap-2">
                <p className="text-sm font-medium text-primary">{author.role}</p>
                <h1 className="text-5xl font-medium leading-none tracking-tighter text-foreground md:text-6xl">{author.name}</h1>
              </div>
              <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">{author.bio}</p>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-background px-6 pb-24 md:px-10 md:pb-32">
        <div className="mx-auto flex max-w-6xl flex-col gap-8">
          <h2 className="text-3xl font-medium tracking-tight text-foreground md:text-4xl">
            {BLOG_AUTHOR_PAGE_COPY.postsTitle} <span className="text-muted-foreground">{posts.length}</span>
          </h2>
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <BlogHubCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default BlogAuthorPage;
