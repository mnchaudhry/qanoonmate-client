'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, MapPin, Star } from 'lucide-react';
import { useAnalytics } from '@/hooks/use-analytics';
import { enumToLabel } from '@/lib/utils';
import { LAWYERS_COPY } from '../home-lawyers.copy';
import type { LawyerCardProps } from '../home-lawyers.types';

const LawyerCard = ({ lawyer }: LawyerCardProps) => {
  const { trackMarketplaceLawyerClick } = useAnalytics();
  const name = lawyer.fullName || `${lawyer.firstname} ${lawyer.lastname}`;
  const initials = `${lawyer.firstname?.[0] ?? ''}${lawyer.lastname?.[0] ?? ''}`;
  const area = lawyer.primarySpecialization ?? lawyer.specializations?.[0];
  const rating = lawyer.avgRating && lawyer.avgRating > 0 ? lawyer.avgRating.toFixed(1) : null;

  return (
    <Link
      href={`/lawyers/${lawyer.username}`}
      onClick={() => trackMarketplaceLawyerClick({ lawyerId: lawyer._id, lawyerName: name, specialization: lawyer.primarySpecialization, city: lawyer.location?.city })}
      className="group flex w-64 shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-border bg-background transition-colors hover:border-primary/40 sm:w-72"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-secondary">
        {lawyer.profilePicture ? (
          <Image src={lawyer.profilePicture} alt={name} fill sizes="288px" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" unoptimized />
        ) : (
          <span className="flex h-full items-center justify-center text-5xl font-semibold uppercase text-muted-foreground">{initials}</span>
        )}
        {rating && (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-background/95 px-2.5 py-1 text-xs font-medium text-foreground">
            <Star className="h-3.5 w-3.5 fill-primary text-primary" />
            {rating}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <p className="truncate text-base font-semibold text-foreground">{name}</p>
        {area && <p className="truncate text-sm text-muted-foreground">{enumToLabel(area)}</p>}
        <div className="mt-auto flex items-center justify-between pt-3 text-sm">
          {lawyer.location?.city ? (
            <span className="inline-flex items-center gap-1 text-muted-foreground">
              <MapPin className="h-3.5 w-3.5" />
              {enumToLabel(lawyer.location.city)}
            </span>
          ) : <span />}
          <span className="inline-flex items-center gap-1 font-medium text-foreground">
            {LAWYERS_COPY.viewProfile}
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
};

export default LawyerCard;
