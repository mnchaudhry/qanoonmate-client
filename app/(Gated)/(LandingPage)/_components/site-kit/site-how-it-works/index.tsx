'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import SectionHeading from '../section-heading';
import SiteSection from '../site-section';
import type { SiteHowItWorksProps } from '../site-kit.types';
import { reveal } from '../site-kit.utils';

const SiteHowItWorks = ({ tone = 'background', eyebrow, title, description, steps }: SiteHowItWorksProps) => (
  <SiteSection tone={tone}>
    <SectionHeading eyebrow={eyebrow} title={title} description={description} tone={tone} />
    <ol className="relative grid gap-6 md:grid-cols-3">
      <span aria-hidden className="absolute left-[16.6%] right-[16.6%] top-6 hidden h-px border-t border-dashed border-primary/40 md:block" />
      {steps.map((step, index) => (
        <motion.li key={step.title} {...reveal(index * 0.1)} className="relative flex flex-col items-center text-center">
          <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-base font-semibold text-primary-foreground ring-8 ring-background">
            {index + 1}
          </span>
          <div className="relative mt-6 aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border bg-secondary">
            <Image src={step.image.src} alt={step.image.alt} fill sizes="(min-width: 768px) 360px, 100vw" className="object-cover" />
          </div>
          <h3 className="mt-6 text-xl font-semibold tracking-tight text-foreground">{step.title}</h3>
          <p className="mt-2 max-w-xs text-base leading-relaxed text-muted-foreground">{step.body}</p>
        </motion.li>
      ))}
    </ol>
  </SiteSection>
);

export default SiteHowItWorks;
