'use client';

import { cn } from '@/lib/utils';
import { LIBRARY_COLLECTIONS } from '../home-law-library.constants';
import { LAW_LIBRARY_COPY, LIBRARY_COLLECTION_COPY } from '../home-law-library.copy';
import type { LibraryNavProps } from '../home-law-library.types';

const LibraryNav = ({ activeId, onSelect }: LibraryNavProps) => (
  <nav aria-label={LAW_LIBRARY_COPY.navLabel} className="hidden flex-col lg:flex">
    {LIBRARY_COLLECTIONS.map((collection, index) => {
      const isActive = collection.id === activeId;
      return (
        <button
          key={collection.id}
          type="button"
          aria-current={isActive ? 'true' : undefined}
          onClick={() => onSelect(collection.id)}
          className="group relative flex items-center gap-4 py-3 text-left"
        >
          <span className={cn('font-mono text-xs transition-colors', isActive ? 'text-primary' : 'text-muted-foreground')}>
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className={cn('text-lg tracking-tight transition-all duration-500', isActive ? 'translate-x-1 font-medium text-foreground' : 'text-muted-foreground group-hover:text-foreground')}>
            {LIBRARY_COLLECTION_COPY[collection.id].navLabel}
          </span>
          <span aria-hidden className="absolute inset-x-0 bottom-0 h-px overflow-hidden bg-border">
            <span className={cn('block h-full origin-left bg-primary transition-transform duration-700', isActive ? 'scale-x-100' : 'scale-x-0')} />
          </span>
        </button>
      );
    })}
  </nav>
);

export default LibraryNav;
