'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { useAnalytics } from '@/hooks/use-analytics';
import * as api from '@/store/api';
import type { ILawyer } from '@/store/types/lawyer.types';
import { LAWYERS_QUERY, LAWYERS_SHOWN } from './home-lawyers.constants';
import type { PracticeFilter } from './home-lawyers.types';

export const useHomeLawyers = () => {
  const { trackMarketplaceFilter, trackCTA } = useAnalytics();
  const [lawyers, setLawyers] = useState<ILawyer[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [practice, setPractice] = useState<PracticeFilter>('all');

  const shown = useMemo(() => {
    const list = practice === 'all' ? lawyers : lawyers.filter((lawyer) => lawyer.specializations?.some((area) => area === practice) || lawyer.primarySpecialization === practice);
    return list.slice(0, LAWYERS_SHOWN);
  }, [lawyers, practice]);

  const selectPractice = useCallback((value: PracticeFilter) => {
    setPractice(value);
    trackMarketplaceFilter({ filterType: 'practice', value });
  }, [trackMarketplaceFilter]);

  const onCtaClick = useCallback((ctaName: string, destination: string) => {
    trackCTA({ section: 'lawyer_marketplace_preview', ctaName, destination });
  }, [trackCTA]);

  useEffect(() => {
    let active = true;
    api.getAllLawyers(LAWYERS_QUERY)
      .then(({ data }) => {
        if (active) setLawyers(data.data?.lawyers ?? []);
      })
      .catch(() => {
        if (active) setHasError(true);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return { shown, isLoading, hasError, practice, selectPractice, onCtaClick };
};
