'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SectionHeading from '../SectionHeading';
import BlogPostCard from './blog-post-card';
import { BLOG_POSTS, BLOGS_HREF } from './home-blog.constants';
import { BLOG_COPY, POPULAR_GUIDES } from './home-blog.copy';

const HomeBlog = () => {
  const [featured, ...rest] = BLOG_POSTS;

  return (
    <section className="bg-background px-4 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow={BLOG_COPY.eyebrow} title={BLOG_COPY.title} description={BLOG_COPY.description} />

        <div className="grid gap-4 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:grid-rows-4">
          <BlogPostCard post={featured} featured />
          {rest.map((post) => (
            <BlogPostCard key={post.id} post={post} />
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center gap-6">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="text-sm text-muted-foreground">{BLOG_COPY.guidesLabel}</span>
            {POPULAR_GUIDES.map((guide) => (
              <Link key={guide.href} href={guide.href} className="rounded-full border border-border bg-background px-3.5 py-1.5 text-sm text-foreground transition-colors hover:bg-secondary">
                {guide.label}
              </Link>
            ))}
          </div>
          <Button variant="outline" asChild>
            <Link href={BLOGS_HREF}>
              {BLOG_COPY.cta}
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HomeBlog;
