import Image from 'next/image';
import SiteSection from '../../../../_components/site-kit/site-section';
import { PRICING_STEPS, PRICING_STEPS_COPY } from '../pricing-page.copy';

const PricingSteps = () => (
  <SiteSection className="pt-0 md:pt-0">
    <div className="flex flex-col gap-12 md:gap-16">
      <h2 className="text-balance text-4xl font-medium leading-tight tracking-tighter text-foreground md:text-5xl">{PRICING_STEPS_COPY.title}</h2>
      <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
        {PRICING_STEPS.map((step, index) => (
          <li key={step.title} className="flex flex-col gap-5">
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-border text-lg font-medium text-foreground">{index + 1}</span>
              <span aria-hidden className="flex-1 border-t border-border" />
            </div>
            <div className="group relative h-48 overflow-hidden rounded-3xl bg-secondary">
              <Image src={step.image.src} alt={step.image.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <h3 className="text-2xl font-medium tracking-tight text-foreground">{step.title}</h3>
            <p className="text-base leading-relaxed text-muted-foreground">{step.body}</p>
          </li>
        ))}
      </ol>
    </div>
  </SiteSection>
);

export default PricingSteps;
