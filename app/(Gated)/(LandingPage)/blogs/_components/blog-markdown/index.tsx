import Image from "next/image";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { cn } from "@/lib/utils";
import { headingId } from "./blog-markdown.utils";

const BlogMarkdown = ({ markdown, lead = false }: { markdown: string; lead?: boolean }) => (
  <ReactMarkdown
    remarkPlugins={[remarkGfm]}
    components={{
      h2: ({ children }) => (
        <h2 id={headingId(children)} className="mt-8 scroll-mt-28 text-2xl font-medium tracking-tight text-foreground first:mt-0 md:text-3xl">
          {children}
        </h2>
      ),
      h3: ({ children }) => <h3 className="mt-6 text-xl font-semibold tracking-tight text-foreground">{children}</h3>,
      p: ({ children }) => (
        <p className={cn("mt-3 text-foreground/80 first:mt-0", { "text-xl leading-relaxed md:text-2xl md:leading-normal": lead, "text-lg leading-8": !lead })}>{children}</p>
      ),
      ul: ({ children }) => <ul className="mt-3 flex list-disc flex-col gap-2 pl-6 text-lg leading-8 text-foreground/80 marker:text-primary">{children}</ul>,
      ol: ({ children }) => <ol className="mt-3 flex list-decimal flex-col gap-2 pl-6 text-lg leading-8 text-foreground/80 marker:font-semibold marker:text-primary">{children}</ol>,
      img: ({ src, alt }) => (typeof src === "string" ? <Image src={src} alt={alt ?? ""} width={1200} height={675} sizes="(min-width: 1024px) 720px, 100vw" className="mt-6 h-auto w-full rounded-xl" /> : null),
      strong: ({ children }) => <strong className="font-semibold text-foreground">{children}</strong>,
      blockquote: ({ children }) => <blockquote className="mt-5 rounded-2xl bg-primary/5 px-6 py-5 [&>p]:mt-0">{children}</blockquote>,
      table: ({ children }) => (
        <div className="mt-5 overflow-x-auto rounded-2xl border border-border">
          <table className="w-full text-left text-base">{children}</table>
        </div>
      ),
      th: ({ children }) => <th className="border-b border-border bg-secondary px-4 py-3 font-semibold text-foreground">{children}</th>,
      td: ({ children }) => <td className="border-b border-border px-4 py-3 text-foreground/80">{children}</td>,
      a: ({ href, children }) => {
        const className = "font-medium text-foreground underline decoration-primary/40 underline-offset-4 transition-colors hover:decoration-primary";
        if (!href) return <span>{children}</span>;
        if (href.startsWith("/") || href.startsWith("#")) {
          return (
            <Link href={href} className={className}>
              {children}
            </Link>
          );
        }
        return (
          <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
            {children}
          </a>
        );
      },
    }}
  >
    {markdown}
  </ReactMarkdown>
);

export default BlogMarkdown;
