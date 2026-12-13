"use client";

import { cn } from "@/lib/utils";
import { useBlogToc } from "./use-blog-toc";

type BlogTocProps = {
  markdown: string;
};

const BlogToc = ({ markdown }: BlogTocProps) => {
  const { headings, activeId } = useBlogToc(markdown);
  if (headings.length === 0) return null;

  return (
    <nav aria-label="In this post">
      <p className="mb-3 text-sm font-semibold text-foreground">In this post</p>
      <ol className="space-y-2">
        {headings.map((heading) => (
          <li key={heading.id}>
            <a href={`#${heading.id}`} className={cn("text-sm leading-snug text-foreground hover:underline focus-visible:underline focus-visible:outline-none", activeId === heading.id && "text-primary")}>
              {heading.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default BlogToc;
