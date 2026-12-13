'use client';

import { useReducedMotion } from 'framer-motion';
import { CLOSING_MARQUEE_SECONDS } from '../site-closing.copy';

export const useQuestionMarqueeRow = (reverse: boolean) => {
  const reduceMotion = useReducedMotion();
  const animate = reduceMotion ? undefined : { x: reverse ? ['-50%', '0%'] : ['0%', '-50%'] };
  const transition = { duration: CLOSING_MARQUEE_SECONDS, ease: 'linear' as const, repeat: Number.POSITIVE_INFINITY };

  return { animate, transition };
};
