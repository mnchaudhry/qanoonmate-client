'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { CORE_FEATURES_ALL_HREF, CORE_FEATURE_ITEMS } from './core-features.constants';
import { CORE_FEATURES_COPY } from './core-features.copy';
import RichText from './rich-text';
import SectionHeading from '../SectionHeading';

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6, delay, ease: 'easeOut' as const },
});

const CoreFeatures = () => (
  <section id="core-features" className="bg-surface px-4 py-16 md:px-6 md:py-24">
    <div className="mx-auto max-w-6xl">
      <SectionHeading eyebrow={CORE_FEATURES_COPY.eyebrow} title={CORE_FEATURES_COPY.title} description={CORE_FEATURES_COPY.description} />

      <div className="flex flex-col gap-16 md:mt-4 md:gap-28">
        {CORE_FEATURE_ITEMS.map(({ id, href, icon: Icon, imageSrc, imagePosition }, index) => {
          const item = CORE_FEATURES_COPY.items[id];
          const isEven = index % 2 === 1;
          return (
            <article key={id} className="grid items-center gap-8 md:grid-cols-12 md:gap-14">
              <motion.div {...reveal()} className={cn('relative h-72 overflow-hidden rounded-xl border border-border bg-secondary sm:h-96 md:col-span-7', { 'md:order-2': isEven })}>
                <Image src={imageSrc} alt={item.imageAlt} fill sizes="(min-width: 768px) 640px, 100vw" className={cn('object-cover', imagePosition)} />
                <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-md border border-border bg-background px-3 py-2 text-sm font-medium text-foreground">
                  <Icon className="h-4 w-4 text-primary" />
                  {item.label}
                </span>
              </motion.div>
              <motion.div {...reveal(0.1)} className={cn('relative isolate md:col-span-5', { 'md:order-1': isEven })}>
                <span aria-hidden className="pointer-events-none absolute -top-12 left-0 -z-10 select-none text-9xl font-semibold leading-none tracking-tighter text-secondary md:-top-16 md:text-[10rem]">
                  {index + 1}
                </span>
                <h3 className="pt-10 text-2xl font-semibold tracking-tight text-foreground md:pt-14 md:text-3xl">{item.title}</h3>
                <div className="mt-4 space-y-3 text-base leading-relaxed text-muted-foreground">
                  {item.paragraphs.map((paragraph, paragraphIndex) => (
                    <p key={paragraphIndex}><RichText value={paragraph} /></p>
                  ))}
                </div>
                <Link href={href} className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline">
                  {CORE_FEATURES_COPY.learnMore}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
            </article>
          );
        })}
      </div>

      <motion.div {...reveal()} className="mt-16 flex justify-center md:mt-24">
        <Button variant="outline" asChild>
          <Link href={CORE_FEATURES_ALL_HREF}>
            {CORE_FEATURES_COPY.allLink}
            <ArrowRight />
          </Link>
        </Button>
      </motion.div>
    </div>
  </section>
);

export default CoreFeatures;
