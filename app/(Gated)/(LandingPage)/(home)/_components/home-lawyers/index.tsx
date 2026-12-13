'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import SectionHeading from '../../../_components/site-kit/section-heading';
import { LAWYER_SIGN_UP_HREF, LAWYERS_HREF, LAWYERS_SHOWN } from './home-lawyers.constants';
import { LAWYERS_COPY, PRACTICE_OPTIONS } from './home-lawyers.copy';
import LawyerCard from './lawyer-card';
import { useHomeLawyers } from './use-home-lawyers';

const HomeLawyers = () => {
  const { shown, isLoading, hasError, practice, selectPractice, onCtaClick } = useHomeLawyers();
  const message = hasError ? LAWYERS_COPY.unavailable : LAWYERS_COPY.empty;

  return (
    <section className="bg-surface py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeading eyebrow={LAWYERS_COPY.eyebrow} title={LAWYERS_COPY.title} description={LAWYERS_COPY.description} />

        <div role="group" aria-label={LAWYERS_COPY.filtersLabel} className="mb-8 flex flex-wrap justify-center gap-2">
          {PRACTICE_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={option.value === practice}
              onClick={() => selectPractice(option.value)}
              className={cn('h-9 rounded-full border px-4 text-sm font-medium transition-colors', {
                'border-foreground bg-foreground text-background': option.value === practice,
                'border-border bg-background text-muted-foreground hover:bg-secondary hover:text-foreground': option.value !== practice,
              })}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-6xl">
        {isLoading ? (
          <div className="flex gap-4 overflow-hidden px-6 md:px-10">
            {Array.from({ length: LAWYERS_SHOWN }).map((_, index) => (
              <div key={index} className="w-64 shrink-0 animate-pulse rounded-2xl border border-border sm:w-72">
                <div className="aspect-[4/5] rounded-t-2xl bg-secondary" />
                <div className="space-y-2 p-4">
                  <div className="h-4 w-2/3 rounded-full bg-secondary" />
                  <div className="h-3 w-1/2 rounded-full bg-secondary" />
                </div>
              </div>
            ))}
          </div>
        ) : shown.length > 0 ? (
          <div className="flex snap-x gap-4 overflow-x-auto scroll-px-4 px-4 pb-2 [scrollbar-width:none] md:scroll-px-6 md:px-6 [&::-webkit-scrollbar]:hidden">
            {shown.map((lawyer) => (
              <LawyerCard key={lawyer._id} lawyer={lawyer} />
            ))}
          </div>
        ) : (
          <div className="mx-4 rounded-2xl border border-dashed border-border px-6 py-14 text-center md:mx-6">
            <p className="text-base text-muted-foreground">{message}</p>
          </div>
        )}
      </div>

      <div className="mx-auto mt-10 flex max-w-6xl flex-col items-center gap-4 px-6 md:px-10">
        <Button asChild>
          <Link href={LAWYERS_HREF} onClick={() => onCtaClick('view_all_lawyers', LAWYERS_HREF)}>
            {LAWYERS_COPY.findLawyer}
            <ArrowRight />
          </Link>
        </Button>
        <p className="text-sm text-muted-foreground">
          {LAWYERS_COPY.joinPrompt}{' '}
          <Link href={LAWYER_SIGN_UP_HREF} onClick={() => onCtaClick('lawyer_sign_up', LAWYER_SIGN_UP_HREF)} className="font-medium text-foreground underline decoration-primary/40 underline-offset-4 hover:decoration-primary">
            {LAWYERS_COPY.join}
          </Link>
        </p>
      </div>
    </section>
  );
};

export default HomeLawyers;
