'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '../section-heading';
import SiteSection from '../site-section';
import type { SiteExploreMoreProps } from '../site-kit.types';
import { reveal } from '../site-kit.utils';

const SiteExploreMore = ({ tone = 'background', eyebrow = 'Explore', title, links }: SiteExploreMoreProps) => (
  <SiteSection tone={tone}>
    <SectionHeading eyebrow={eyebrow} title={title} tone={tone} />
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {links.map((link, index) => (
        <motion.div key={link.href} {...reveal(index * 0.06)}>
          <Link href={link.href} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-background transition-colors hover:border-primary/40">
            <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
              <Image src={link.image.src} alt={link.image.alt} fill sizes="(min-width: 1024px) 280px, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
            </div>
            <div className="flex flex-1 flex-col gap-1.5 p-5">
              <h3 className="flex items-center justify-between gap-2 text-base font-semibold text-foreground">
                {link.title}
                <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{link.body}</p>
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  </SiteSection>
);

export default SiteExploreMore;
