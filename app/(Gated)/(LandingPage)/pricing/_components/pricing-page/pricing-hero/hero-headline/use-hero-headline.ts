'use client';

import { useReducedMotion } from 'framer-motion';
import { useMemo } from 'react';

export const useHeroHeadline = (lines: string[]) => {
  const reduceMotion = useReducedMotion();
  const words = useMemo(() => {
    let index = 0;
    return lines.map((line, lineIndex) => ({
      key: `${lineIndex}-${line}`,
      isAccent: lineIndex === lines.length - 1,
      words: line.split(' ').map((text) => ({ key: `${lineIndex}-${index}-${text}`, text, delay: 0.08 * index++ })),
    }));
  }, [lines]);

  return { words, initial: reduceMotion ? false : { opacity: 0, y: 16, filter: 'blur(6px)' } };
};
