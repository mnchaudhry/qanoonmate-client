'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { SOURCE_LINE_WIDTHS, SUMMARY_MODES } from '../home-summaries.constants';
import { SUMMARIES_COPY, SUMMARY_MODE_COPY } from '../home-summaries.copy';
import type { SummaryPreviewProps } from '../home-summaries.types';

const SummaryPreview = ({ modeId }: SummaryPreviewProps) => {
  const copy = SUMMARY_MODE_COPY[modeId];
  const Icon = (SUMMARY_MODES.find((mode) => mode.id === modeId) ?? SUMMARY_MODES[0]).icon;

  return (
    <div className="relative grid items-stretch gap-4 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1.15fr)] lg:gap-6">
      <div className="relative">
        <span aria-hidden className="absolute inset-x-6 -bottom-3 top-3 rounded-2xl border border-border bg-background" />
        <span aria-hidden className="absolute inset-x-3 -bottom-1.5 top-1.5 rounded-2xl border border-border bg-background" />
        <div className="relative flex h-full flex-col rounded-2xl border border-border bg-background p-6">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{SUMMARIES_COPY.sourceLabel}</p>
          <div className="mt-4 flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary text-foreground">
              <Icon className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground">{copy.sourceKind}</p>
              <p className="truncate text-sm font-semibold text-foreground">{copy.sourceTitle}</p>
            </div>
          </div>
          <div aria-hidden className="mt-6 flex flex-1 flex-col gap-2.5 overflow-hidden [mask-image:linear-gradient(to_bottom,black_55%,transparent)]">
            {SOURCE_LINE_WIDTHS.map((width, index) => (
              <span key={index} className={cn('h-2 rounded-full bg-muted', width)} />
            ))}
          </div>
        </div>
      </div>

      <div aria-hidden className="flex items-center justify-center">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground lg:rotate-0 rotate-90">
          <ArrowRight className="h-5 w-5" />
        </span>
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-primary/30 bg-background p-6 md:p-7">
        <div className="flex items-center justify-between gap-3">
          <p className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            {SUMMARIES_COPY.summaryLabel}
          </p>
          <span className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted-foreground">{SUMMARIES_COPY.example}</span>
        </div>
        <AnimatePresence mode="wait">
          <motion.dl
            key={modeId}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.3 }}
            className="mt-5 flex flex-col"
          >
            {copy.summaryRows.map((row, index) => (
              <motion.div
                key={row.label}
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.1 + index * 0.08 }}
                className="grid gap-1 border-t border-border py-4 first:border-t-0 first:pt-0 sm:grid-cols-[9rem_1fr] sm:gap-4"
              >
                <dt className="text-sm font-medium text-foreground">{row.label}</dt>
                <dd className="text-sm leading-relaxed text-muted-foreground">{row.text}</dd>
              </motion.div>
            ))}
          </motion.dl>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default SummaryPreview;
