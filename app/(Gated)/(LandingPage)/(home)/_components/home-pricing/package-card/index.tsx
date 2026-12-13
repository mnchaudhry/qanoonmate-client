'use client';

import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { PRICING_COPY, PRICING_PACKAGE_COPY } from '../home-pricing.copy';
import type { PackageCardProps } from '../home-pricing.types';

const PackageCard = ({ plan, onBuy }: PackageCardProps) => {
  const copy = PRICING_PACKAGE_COPY[plan.id];

  return (
    <div className={cn('relative flex flex-col rounded-2xl border p-6 md:p-8', {
      'border-foreground bg-foreground text-background': plan.popular,
      'border-border bg-background text-foreground': !plan.popular,
    })}>
      {plan.popular && (
        <span className="absolute -top-3 left-6 rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">{PRICING_COPY.popular}</span>
      )}
      <p className="text-lg font-semibold">{copy.name}</p>
      <p className={cn('mt-1 text-sm leading-relaxed', { 'text-background/70': plan.popular, 'text-muted-foreground': !plan.popular })}>{copy.description}</p>
      <p className="mt-6 flex items-baseline gap-2">
        <span className="text-5xl font-semibold tracking-tight">${plan.priceUsd}</span>
        <span className={cn('text-sm', { 'text-background/70': plan.popular, 'text-muted-foreground': !plan.popular })}>{PRICING_COPY.oneTime}</span>
      </p>
      <p className={cn('mt-1 text-sm', { 'text-background/70': plan.popular, 'text-muted-foreground': !plan.popular })}>
        <span className="font-semibold text-primary">{plan.credits}</span> {PRICING_COPY.credits}
      </p>
      <ul className={cn('mt-6 flex flex-col gap-3 border-t pt-6', { 'border-background/15': plan.popular, 'border-border': !plan.popular })}>
        {copy.features.map((feature) => (
          <li key={feature} className={cn('flex gap-3 text-sm', { 'text-background/80': plan.popular, 'text-muted-foreground': !plan.popular })}>
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            {feature}
          </li>
        ))}
      </ul>
      <Button className="mt-8 w-full" variant={plan.popular ? 'default' : 'outline'} onClick={() => onBuy(plan)}>
        {PRICING_COPY.buy}
      </Button>
    </div>
  );
};

export default PackageCard;
