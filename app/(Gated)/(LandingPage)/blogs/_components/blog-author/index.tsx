import Image from "next/image";
import Link from "next/link";
import { BLOG_AUTHOR_PAGE_COPY } from "../../_content/blog-authors/blog-authors.copy";
import { blogAuthorPath, getBlogAuthor } from "../../_content/blog-authors/blog-authors.utils";

const BlogAuthor = ({ authorSlug }: { authorSlug: string }) => {
  const author = getBlogAuthor(authorSlug);
  if (!author) return null;

  return (
    <div className="mt-12 flex items-start gap-4 rounded-2xl bg-secondary p-6">
      <Link href={blogAuthorPath(author.slug)} className="relative size-14 shrink-0 overflow-hidden rounded-full bg-background">
        <Image src={author.avatar} alt={author.name} fill sizes="56px" className="object-cover" />
      </Link>
      <div className="flex flex-col gap-1">
        <p className="text-sm text-muted-foreground">{BLOG_AUTHOR_PAGE_COPY.writtenBy}</p>
        <Link href={blogAuthorPath(author.slug)} className="text-lg font-semibold tracking-tight text-foreground underline-offset-4 hover:underline">
          {author.name}
        </Link>
        <p className="mt-1 text-base leading-relaxed text-muted-foreground">{author.bio}</p>
        <p className="mt-2 text-sm text-muted-foreground">
          {BLOG_AUTHOR_PAGE_COPY.disclaimer}{" "}
          <Link href="/lawyers" className="font-medium text-foreground underline decoration-primary/40 underline-offset-4 hover:decoration-primary">
            {BLOG_AUTHOR_PAGE_COPY.lawyerLink}
          </Link>
          .
        </p>
      </div>
    </div>
  );
};

export default BlogAuthor;
