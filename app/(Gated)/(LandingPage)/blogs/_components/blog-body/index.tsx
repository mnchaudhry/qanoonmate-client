import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import BlogToc from "../blog-toc";
import { extractHeadings } from "../blog-toc/blog-toc.utils";

type BlogBodyProps = {
  markdown: string;
};

const BlogBody = ({ markdown }: BlogBodyProps) => {
  const headings = extractHeadings(markdown);
  let headingIndex = 0;

  return (
    <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 pb-16 pt-8 md:px-6 md:pb-24 md:pt-12 lg:grid-cols-12 lg:gap-x-12">
      <div className="prose prose-neutral min-w-0 max-w-none lg:col-span-8 prose-headings:scroll-mt-24 prose-headings:font-heading prose-headings:font-semibold prose-headings:tracking-tight prose-headings:text-foreground prose-p:text-foreground prose-li:text-foreground prose-a:text-primary prose-strong:text-foreground">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            h2: ({ children }) => {
              const id = headings[headingIndex]?.id;
              headingIndex += 1;
              return (
                <h2 id={id} className="scroll-mt-24">
                  {children}
                </h2>
              );
            },
            a: ({ href, children }) => {
              if (!href) return <span>{children}</span>;
              if (href.startsWith("/")) {
                return (
                  <Link href={href} className="text-primary underline decoration-border underline-offset-4 hover:decoration-primary">
                    {children}
                  </Link>
                );
              }
              return <a href={href}>{children}</a>;
            },
          }}
        >
          {markdown}
        </ReactMarkdown>
      </div>
      <aside className="lg:col-span-4">
        <div className="border-t border-border pt-6 lg:sticky lg:top-28 lg:border-t-0 lg:pt-0">
          <BlogToc markdown={markdown} />
        </div>
      </aside>
    </div>
  );
};

export default BlogBody;
