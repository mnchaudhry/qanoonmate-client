'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { LIBRARY_ASK_HREF } from '../home-law-library.constants';
import { LAW_LIBRARY_COPY, LIBRARY_COLLECTION_COPY } from '../home-law-library.copy';
import type { LibraryCardProps } from '../home-law-library.types';

const LibraryCard = ({ collection, index, total, cardRef, onLinkClick }: LibraryCardProps) => {
  const copy = LIBRARY_COLLECTION_COPY[collection.id];

  return (
    <article
      ref={cardRef}
      data-collection={collection.id}
      className="grid scroll-mt-28 overflow-hidden rounded-2xl border border-border bg-background md:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)]"
    >
      <div className="relative min-h-72 overflow-hidden bg-secondary md:min-h-[32rem]">
        <Image src={collection.imageSrc} alt={copy.imageAlt} fill sizes="(min-width: 1024px) 380px, (min-width: 768px) 45vw, 100vw" className="object-cover" />
        <span className="absolute left-4 top-4 inline-flex h-7 items-center rounded-full bg-background/90 px-3 font-mono text-xs text-foreground backdrop-blur">
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
      </div>

      <div className="flex flex-col gap-6 p-6 md:p-9">
        <h3 className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl">{copy.title}</h3>

        <dl className="flex flex-col gap-4">
          {copy.rows.map((row) => (
            <div key={row.label} className="grid grid-cols-[6.5rem_1fr] gap-4 border-t border-border pt-4">
              <dt className="text-sm text-muted-foreground">{row.label}</dt>
              <dd className="text-base leading-relaxed text-foreground">{row.text}</dd>
            </div>
          ))}
          {copy.popular.length > 0 && (
            <div className="grid grid-cols-[6.5rem_1fr] gap-4 border-t border-border pt-4">
              <dt className="text-sm text-muted-foreground">{copy.popularLabel}</dt>
              <dd>
                <ul className="flex flex-col gap-2">
                  {copy.popular.map((label, itemIndex) => {
                    const href = collection.popularHrefs[itemIndex];
                    return (
                      <li key={label}>
                        <Link href={href} onClick={() => onLinkClick(collection.id, label, href)} className="group inline-flex items-center gap-1.5 text-base font-medium text-foreground underline decoration-primary/40 underline-offset-4 transition-colors hover:decoration-primary">
                          {label}
                          <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </dd>
            </div>
          )}
        </dl>

        <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-border pt-5">
          <Button size="sm" className="px-4" asChild>
            <Link href={collection.href} onClick={() => onLinkClick(collection.id, copy.browse, collection.href)}>
              {copy.browse}
              <ArrowRight />
            </Link>
          </Button>
          <Button size="sm" variant="ghost" className="px-4 text-muted-foreground hover:text-foreground" asChild>
            <Link href={LIBRARY_ASK_HREF}>{LAW_LIBRARY_COPY.ask}</Link>
          </Button>
        </div>
      </div>
    </article>
  );
};

export default LibraryCard;
