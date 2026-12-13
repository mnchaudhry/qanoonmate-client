'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useAnalytics } from '@/hooks/use-analytics';
import { cn } from '@/lib/utils';
import { BLOG_COPY, BLOG_POST_COPY } from '../home-blog.copy';
import type { BlogPostCardProps } from '../home-blog.types';

const BlogPostCard = ({ post, featured = false }: BlogPostCardProps) => {
  const { trackBlogTeaserClick } = useAnalytics();
  const copy = BLOG_POST_COPY[post.id];

  return (
    <Link
      href={post.href}
      onClick={() => trackBlogTeaserClick({ blogSlug: post.href, blogTitle: copy.title })}
      className={cn('group flex overflow-hidden rounded-2xl border border-border bg-background transition-colors hover:border-primary/40', {
        'flex-col lg:row-span-4': featured,
        'flex-col sm:flex-row': !featured,
      })}
    >
      <div className={cn('relative shrink-0 overflow-hidden bg-secondary', {
        'aspect-[16/10] w-full lg:aspect-auto lg:flex-1': featured,
        'aspect-[16/10] w-full sm:aspect-auto sm:w-44': !featured,
      })}>
        <Image src={post.imageSrc} alt={copy.imageAlt} fill sizes={featured ? '(min-width: 1024px) 560px, 100vw' : '(min-width: 640px) 176px, 100vw'} className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
      </div>
      <div className={cn('flex flex-col gap-2', { 'p-6 md:p-8': featured, 'p-5': !featured })}>
        <span className="text-xs font-semibold uppercase tracking-wide text-primary">{copy.topic}</span>
        <h3 className={cn('font-semibold tracking-tight text-foreground', { 'text-2xl md:text-3xl': featured, 'text-base leading-snug': !featured })}>{copy.title}</h3>
        {featured && <p className="text-base leading-relaxed text-muted-foreground">{copy.excerpt}</p>}
        <span className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-medium text-foreground">
          {BLOG_COPY.read}
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
};

export default BlogPostCard;
