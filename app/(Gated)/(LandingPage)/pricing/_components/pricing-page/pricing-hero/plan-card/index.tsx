import { Check } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { PRICING_HERO_COPY } from '../../pricing-page.copy';
import type { PricingPlan } from '../../pricing-page.types';

const PlanCard = ({ plan, onBuy }: { plan: PricingPlan; onBuy: (plan: PricingPlan) => void }) => (
  <li className={cn('flex flex-col gap-8 overflow-hidden rounded-3xl border p-8', { 'border-primary bg-canvas': plan.isFeatured, 'border-border bg-background': !plan.isFeatured })}>
    <div className="relative -mx-8 -mt-8 h-44">
      <Image src={plan.image.src} alt={plan.image.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" priority />
    </div>
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-foreground">{plan.name}</h2>
        {plan.isFeatured ? <span className="rounded-full bg-primary px-2.5 py-0.5 text-xs font-medium uppercase tracking-widest text-primary-foreground">{PRICING_HERO_COPY.popular}</span> : null}
      </div>
      <p className="text-base text-muted-foreground">{plan.blurb}</p>
    </div>
    <div className="flex flex-col gap-1">
      <p className="flex items-baseline gap-2">
        <span className="text-5xl font-medium leading-none tracking-tighter text-foreground">{plan.price}</span>
        <span className="text-sm text-muted-foreground">{PRICING_HERO_COPY.cadence}</span>
      </p>
      <p className="text-sm text-muted-foreground">
        {plan.credits} {PRICING_HERO_COPY.credits}
      </p>
    </div>
    <ul className="flex flex-1 flex-col gap-3">
      {plan.features.map((feature) => (
        <li key={feature} className="flex items-start gap-3 text-base text-foreground">
          <Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden />
          {feature}
        </li>
      ))}
    </ul>
    <Button variant={plan.isFeatured ? 'default' : 'outline'} onClick={() => onBuy(plan)}>
      {PRICING_HERO_COPY.buy}
    </Button>
  </li>
);

export default PlanCard;
