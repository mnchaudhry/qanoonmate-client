'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Fragment } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { SiteHeroProps } from '../site-kit.types';
import { reveal } from '../site-kit.utils';

const SiteHero = ({ breadcrumbs, eyebrow, title, lead, primary, secondary, image, imageLabel }: SiteHeroProps) => (
  <section className="bg-background px-4 pb-16 pt-28 md:px-6 md:pb-24 md:pt-36">
    <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-14">
      <motion.div {...reveal()} className="flex flex-col gap-6">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
            {breadcrumbs.map((crumb, index) => (
              <Fragment key={crumb.href}>
                {index > 0 && <ChevronRight aria-hidden className="h-3.5 w-3.5" />}
                <li>
                  {index === breadcrumbs.length - 1 ? (
                    <span aria-current="page" className="text-foreground">{crumb.label}</span>
                  ) : (
                    <Link href={crumb.href} className="hover:text-foreground">{crumb.label}</Link>
                  )}
                </li>
              </Fragment>
            ))}
          </ol>
        </nav>
        <span className="text-sm font-semibold uppercase tracking-wider text-primary">{eyebrow}</span>
        <h1 className="text-balance text-4xl font-semibold tracking-tight text-foreground md:text-5xl lg:text-6xl">{title}</h1>
        <p className="max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">{lead}</p>
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <Link href={primary.href}>
              {primary.label}
              <ArrowRight />
            </Link>
          </Button>
          {secondary && (
            <Button variant="outline" asChild>
              <Link href={secondary.href}>{secondary.label}</Link>
            </Button>
          )}
        </div>
      </motion.div>
      <motion.div {...reveal(0.1)} className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border bg-secondary lg:aspect-[5/6]">
        <Image src={image.src} alt={image.alt} fill priority sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
        {imageLabel && (
          <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-background px-3.5 py-2 text-sm font-medium text-foreground">
            <Sparkles className="h-4 w-4 text-primary" />
            {imageLabel}
          </span>
        )}
      </motion.div>
    </div>
  </section>
);

export default SiteHero;
