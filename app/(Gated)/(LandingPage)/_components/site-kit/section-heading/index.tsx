'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import type { SectionHeadingProps } from '../site-kit.types';
import { reveal } from '../site-kit.utils';

const SectionHeading = ({ eyebrow, title, description, tone = 'background' }: SectionHeadingProps) => (
  <motion.div {...reveal()} className="mx-auto mb-12 max-w-3xl text-center md:mb-16">
    <p className={cn('text-sm font-semibold uppercase tracking-wider', { 'text-accent': tone === 'dark', 'text-primary': tone !== 'dark' })}>{eyebrow}</p>
    <h2 className={cn('mt-3 text-balance text-3xl font-semibold tracking-tight md:text-4xl lg:text-5xl', { 'text-primary-foreground': tone === 'dark', 'text-foreground': tone !== 'dark' })}>{title}</h2>
    {description && (
      <p className={cn('mx-auto mt-4 max-w-2xl text-balance text-base leading-relaxed md:text-lg', { 'text-primary-foreground/70': tone === 'dark', 'text-muted-foreground': tone !== 'dark' })}>{description}</p>
    )}
  </motion.div>
);

export default SectionHeading;
