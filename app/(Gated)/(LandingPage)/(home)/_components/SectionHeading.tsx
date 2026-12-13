'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  tone?: 'light' | 'dark';
}

const SectionHeading = ({ eyebrow, title, description, tone = 'light' }: SectionHeadingProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-80px' }}
    transition={{ duration: 0.6, ease: 'easeOut' }}
    className="mx-auto mb-12 max-w-3xl text-center md:mb-16"
  >
    <p className={cn('text-sm font-semibold uppercase tracking-wider', { 'text-primary': tone === 'light', 'text-accent': tone === 'dark' })}>{eyebrow}</p>
    <h2 className={cn('mt-3 text-balance text-3xl font-semibold tracking-tight md:text-4xl lg:text-5xl', { 'text-foreground': tone === 'light', 'text-primary-foreground': tone === 'dark' })}>{title}</h2>
    {description && <p className={cn('mx-auto mt-4 max-w-2xl text-balance text-base leading-relaxed md:text-lg', { 'text-muted-foreground': tone === 'light', 'text-primary-foreground/70': tone === 'dark' })}>{description}</p>}
  </motion.div>
);

export default SectionHeading;
