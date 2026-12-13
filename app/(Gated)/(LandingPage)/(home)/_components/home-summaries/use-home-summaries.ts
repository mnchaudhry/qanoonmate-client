'use client';

import { useCallback, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAnalytics } from '@/hooks/use-analytics';
import { SUMMARIZER_HREF } from './home-summaries.constants';
import type { SummaryModeId } from './home-summaries.types';

export const useHomeSummaries = () => {
  const router = useRouter();
  const { trackSummariesTabSwitch, trackCTA } = useAnalytics();
  const [activeId, setActiveId] = useState<SummaryModeId>('act');

  const modeHref = `${SUMMARIZER_HREF}?${new URLSearchParams({ mode: activeId }).toString()}`;

  const selectMode = useCallback((id: SummaryModeId) => {
    setActiveId(id);
    trackSummariesTabSwitch({ tab: id });
  }, [trackSummariesTabSwitch]);

  const openSummarizer = useCallback(() => {
    trackCTA({ section: 'summaries_preview', ctaName: 'start_using_summarizer', destination: modeHref, extra: { mode: activeId } });
  }, [activeId, modeHref, trackCTA]);

  const tryExample = useCallback((example: string) => {
    const href = `${SUMMARIZER_HREF}?${new URLSearchParams({ mode: activeId, example }).toString()}`;
    trackCTA({ section: 'summaries_preview', ctaName: 'try_example', destination: href, extra: { example, mode: activeId } });
    router.push(href);
  }, [activeId, router, trackCTA]);

  return { activeId, modeHref, selectMode, openSummarizer, tryExample };
};
