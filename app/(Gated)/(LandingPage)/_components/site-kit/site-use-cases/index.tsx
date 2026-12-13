'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '../section-heading';
import SiteSection from '../site-section';
import type { SiteUseCasesProps } from '../site-kit.types';
import { reveal } from '../site-kit.utils';

const SiteUseCases = ({ tone = 'background', eyebrow, title, description, items, linkLabel }: SiteUseCasesProps) => (
  <SiteSection tone={tone}>
    <SectionHeading eyebrow={eyebrow} title={title} description={description} tone={tone} />
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item, index) => (
        <motion.div key={item.href} {...reveal(index * 0.08)}>
          <Link href={item.href} className="group relative flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-2xl bg-secondary">
            <Image src={item.image.src} alt={item.image.alt} fill sizes="(min-width: 1024px) 280px, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
            <div className="relative flex flex-col gap-2 p-5">
              <h3 className="text-xl font-semibold tracking-tight text-white">{item.title}</h3>
              <p className="text-sm leading-relaxed text-white/80">{item.body}</p>
              <span className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-white">
                {linkLabel}
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  </SiteSection>
);

export default SiteUseCases;
