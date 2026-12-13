'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useAnalytics } from '@/hooks/use-analytics';
import { LIBRARY_COLLECTIONS } from './home-law-library.constants';
import type { LibraryCollectionId } from './home-law-library.types';

export const useHomeLawLibrary = () => {
  const cardRefs = useRef<Partial<Record<LibraryCollectionId, HTMLElement | null>>>({});
  const { trackKBTabSwitch, trackKBCardClick } = useAnalytics();
  const [activeId, setActiveId] = useState<LibraryCollectionId>('acts');

  const active = useMemo(() => LIBRARY_COLLECTIONS.find((collection) => collection.id === activeId) ?? LIBRARY_COLLECTIONS[0], [activeId]);

  const setCardRef = useCallback((id: LibraryCollectionId) => (node: HTMLElement | null) => {
    cardRefs.current[id] = node;
  }, []);

  const scrollToCollection = useCallback((id: LibraryCollectionId) => {
    trackKBTabSwitch({ tabKey: id });
    cardRefs.current[id]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [trackKBTabSwitch]);

  const onLinkClick = useCallback((categoryKey: LibraryCollectionId, title: string, destination: string) => {
    trackKBCardClick({ categoryKey, title, destination });
  }, [trackKBCardClick]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting);
      if (visible.length === 0) return;
      const id = visible[0].target.getAttribute('data-collection');
      const match = LIBRARY_COLLECTIONS.find((collection) => collection.id === id);
      if (match) setActiveId(match.id);
    }, { rootMargin: '-45% 0px -45% 0px' });
    Object.values(cardRefs.current).forEach((node) => node && observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return { active, activeId, setCardRef, scrollToCollection, onLinkClick };
};
