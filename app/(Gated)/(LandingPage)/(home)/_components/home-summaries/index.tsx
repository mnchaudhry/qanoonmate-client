'use client';

import Link from 'next/link';
import { ArrowRight, CornerDownRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import SectionHeading from '../../../_components/site-kit/section-heading';
import { SUMMARY_MODES } from './home-summaries.constants';
import { SUMMARIES_COPY, SUMMARY_MODE_COPY } from './home-summaries.copy';
import SummaryPreview from './summary-preview';
import { useHomeSummaries } from './use-home-summaries';

const HomeSummaries = () => {
  const { activeId, modeHref, selectMode, openSummarizer, tryExample } = useHomeSummaries();

  return (
    <section className="bg-surface px-4 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow={SUMMARIES_COPY.eyebrow} title={SUMMARIES_COPY.title} description={SUMMARIES_COPY.description} />

        <div role="tablist" aria-label={SUMMARIES_COPY.tabsLabel} className="mx-auto mb-10 flex w-fit max-w-full gap-1 overflow-x-auto rounded-full border border-border bg-background p-1">
          {SUMMARY_MODES.map(({ id, icon: Icon }) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={id === activeId}
              onClick={() => selectMode(id)}
              className={cn('inline-flex h-9 shrink-0 items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors', {
                'bg-foreground text-background': id === activeId,
                'text-muted-foreground hover:bg-secondary hover:text-foreground': id !== activeId,
              })}
            >
              <Icon className="h-4 w-4" />
              {SUMMARY_MODE_COPY[id].tab}
            </button>
          ))}
        </div>

        <SummaryPreview modeId={activeId} />

        <div className="mt-10 flex flex-col items-center gap-5">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="text-sm text-muted-foreground">{SUMMARIES_COPY.examplesLabel}</span>
            {SUMMARY_MODE_COPY[activeId].examples.map((example) => (
              <button
                key={example}
                type="button"
                onClick={() => tryExample(example)}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3.5 py-1.5 text-sm text-foreground transition-colors hover:bg-secondary"
              >
                <CornerDownRight className="h-3.5 w-3.5 text-primary" />
                {example}
              </button>
            ))}
          </div>
          <Button asChild>
            <Link href={modeHref} onClick={openSummarizer}>
              {SUMMARIES_COPY.cta}
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HomeSummaries;
