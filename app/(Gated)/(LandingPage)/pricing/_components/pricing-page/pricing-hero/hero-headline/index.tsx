'use client';

import { motion } from 'framer-motion';
import { Fragment } from 'react';
import { cn } from '@/lib/utils';
import { useHeroHeadline } from './use-hero-headline';

const HeroHeadline = ({ lines }: { lines: string[] }) => {
  const { words, initial } = useHeroHeadline(lines);

  return (
    <h1 className="text-balance text-5xl font-medium leading-none tracking-tighter text-foreground sm:text-6xl lg:text-7xl">
      {words.map((line) => (
        <span key={line.key} className={cn('block', { 'text-primary': line.isAccent })}>
          {line.words.map((word) => (
            <Fragment key={word.key}>
              <motion.span className="inline-block" initial={initial} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 0.7, delay: word.delay, ease: [0.16, 1, 0.3, 1] }}>
                {word.text}
              </motion.span>{' '}
            </Fragment>
          ))}
        </span>
      ))}
    </h1>
  );
};

export default HeroHeadline;
