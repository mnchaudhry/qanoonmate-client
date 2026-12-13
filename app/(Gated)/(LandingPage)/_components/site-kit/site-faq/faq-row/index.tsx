'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { SiteFaqRowProps } from '../../site-kit.types';

const FaqRow = ({ item, index, isOpen, onToggle }: SiteFaqRowProps) => {
  const id = `faq-answer-${index}`;

  return (
    <div className="border-b border-border">
      <button type="button" aria-expanded={isOpen} aria-controls={id} onClick={onToggle} className="group flex w-full items-start gap-5 py-6 text-left md:gap-8">
        <span className={cn('pt-1 font-mono text-sm transition-colors', { 'text-primary': isOpen, 'text-muted-foreground': !isOpen })}>
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="flex-1 text-lg font-medium tracking-tight text-foreground md:text-xl">{item.question}</span>
        <span className={cn('flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300', {
          'rotate-45 border-primary bg-primary text-primary-foreground': isOpen,
          'border-border bg-background text-foreground group-hover:bg-secondary': !isOpen,
        })}>
          <Plus className="h-4 w-4" />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={id}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-6 pl-10 pr-12 text-base leading-relaxed text-muted-foreground md:pl-14 md:pr-16">{item.answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FaqRow;
