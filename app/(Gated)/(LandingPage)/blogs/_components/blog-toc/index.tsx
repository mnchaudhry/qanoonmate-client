"use client";

import { cn } from "@/lib/utils";
import { useBlogToc } from "./use-blog-toc";

const BlogToc = ({ markdown }: { markdown: string }) => {
  const { headings, activeId } = useBlogToc(markdown);
  if (headings.length === 0) return null;

  return (
    <nav aria-label="In this post" className="flex max-h-[calc(100vh-9rem)] flex-col gap-4 overflow-y-auto">
      <p className="text-sm font-semibold text-foreground">In this post</p>
      <ol className="flex flex-col gap-1 border-l border-border">
        {headings.map((heading) => (
          <li key={heading.id}>
            <a
              href={`#${heading.id}`}
              className={cn("-ml-px block border-l py-1 pl-4 text-sm leading-snug transition-colors hover:text-foreground", {
                "border-primary font-medium text-primary": heading.id === activeId,
                "border-transparent text-muted-foreground": heading.id !== activeId,
              })}
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default BlogToc;
