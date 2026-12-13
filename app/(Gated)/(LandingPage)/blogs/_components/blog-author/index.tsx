import Image from "next/image";
import Link from "next/link";

const BlogAuthor = ({ name }: { name: string }) => (
  <div className="mt-12 flex items-start gap-4 rounded-2xl border border-border p-6">
    <span className="relative size-12 shrink-0 overflow-hidden rounded-full border border-border bg-background">
      <Image src="/general/mini-logo.png" alt="" fill sizes="48px" className="object-contain p-2" />
    </span>
    <div className="flex flex-col gap-1">
      <p className="text-sm text-muted-foreground">Written by</p>
      <p className="text-lg font-semibold tracking-tight text-foreground">{name}</p>
      <p className="mt-1 text-base leading-relaxed text-muted-foreground">
        QanoonMate explains Pakistani law in plain words. This post is general information, not legal advice on your case. For that,{" "}
        <Link href="/lawyers" className="font-medium text-foreground underline decoration-primary/40 underline-offset-4 hover:decoration-primary">
          talk to a lawyer
        </Link>
        .
      </p>
    </div>
  </div>
);

export default BlogAuthor;
