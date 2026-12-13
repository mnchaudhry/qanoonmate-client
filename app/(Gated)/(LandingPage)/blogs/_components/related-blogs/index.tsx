import Image from "next/image";
import Link from "next/link";
import { blogPostPath } from "../../_content/blog-posts/blog-posts.utils";
import type { BlogPost } from "../../_content/blog-posts/blog-posts.types";

type RelatedBlogsProps = {
  posts: BlogPost[];
};

const RelatedBlogs = ({ posts }: RelatedBlogsProps) => {
  if (posts.length === 0) return null;

  return (
    <section className="bg-background" aria-label="Keep reading">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 md:px-6 lg:py-16">
        <h2 className="font-heading text-3xl font-semibold tracking-tight text-foreground md:text-4xl">Keep reading</h2>
        <ul className="flex snap-x gap-6 overflow-x-auto pb-2">
          {posts.map((post) => (
            <li key={post.slug} className="w-72 shrink-0 snap-start sm:w-80">
              <Link href={blogPostPath(post.slug)} className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-background transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                <Image src={post.image.src} alt={post.image.alt} width={post.image.width} height={post.image.height} sizes="320px" className="aspect-video w-full object-cover" />
                <span className="flex flex-col gap-2 p-4">
                  <span className="text-xs font-semibold uppercase tracking-wide text-primary">{post.category.title}</span>
                  <span className="font-heading text-lg font-semibold leading-snug tracking-tight text-foreground">{post.title}</span>
                  <span className="text-sm text-muted-foreground">{post.authorName}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default RelatedBlogs;
