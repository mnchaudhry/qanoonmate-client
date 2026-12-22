"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import SectionHeading from "../section-heading";
import type { SiteBlogsProps } from "../site-kit.types";
import SiteSection from "../site-section";
import BlogPostCard from "./blog-post-card";
import { SITE_BLOGS_HREF } from "./site-blogs.constants";
import { SITE_BLOGS_COPY } from "./site-blogs.copy";

const SiteBlogs = ({ tone = "background", eyebrow = SITE_BLOGS_COPY.eyebrow, title, description, posts, guides, showCta = true }: SiteBlogsProps) => {
  const [featured, ...rest] = posts;

  if (!featured) return null;

  return (
    <SiteSection tone={tone}>
      <SectionHeading eyebrow={eyebrow} title={title} description={description} tone={tone} />
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:grid-rows-4">
        {featured && <BlogPostCard post={featured} featured />}
        {rest.slice(0, 4).map((post) => (
          <BlogPostCard key={post.href} post={post} />
        ))}
      </div>
      {(Boolean(guides?.length) || showCta) && (
        <div className="mt-10 flex flex-col items-center gap-6">
          {guides && guides.length > 0 && (
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="text-sm text-muted-foreground">{SITE_BLOGS_COPY.guidesLabel}</span>
              {guides.map((guide) => (
                <Link key={guide.href} href={guide.href} className="rounded-full border border-border bg-background px-3.5 py-1.5 text-sm text-foreground transition-colors hover:bg-secondary">
                  {guide.label}
                </Link>
              ))}
            </div>
          )}
          {showCta && (
            <Button variant="outline" asChild>
              <Link href={SITE_BLOGS_HREF}>
                {SITE_BLOGS_COPY.cta}
                <ArrowRight />
              </Link>
            </Button>
          )}
        </div>
      )}
    </SiteSection>
  );
};

export default SiteBlogs;
