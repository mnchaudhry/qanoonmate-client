'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SiteSection from '../site-section';
import type { CtaBandProps } from '../site-kit.types';
import { reveal } from '../site-kit.utils';
import { useCtaBand } from './use-cta-band';

const CtaBand = ({ tone = 'background', title, body, primary, secondary, image, analyticsSection }: CtaBandProps) => {
  const { onClick } = useCtaBand(analyticsSection);

  return (
    <SiteSection tone={tone}>
      <motion.div {...reveal()} className="grid overflow-hidden rounded-3xl bg-primary-dark md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div className="flex flex-col justify-center gap-6 p-8 md:p-12">
          <h2 className="text-balance text-3xl font-semibold tracking-tight text-white md:text-4xl">{title}</h2>
          <p className="max-w-md text-base leading-relaxed text-white/70">{body}</p>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <Link href={primary.href} onClick={() => onClick(primary.label, primary.href)}>
                {primary.label}
                <ArrowRight />
              </Link>
            </Button>
            {secondary && (
              <Button variant="outline" className="border-white/25 bg-transparent text-white hover:bg-white/10" asChild>
                <Link href={secondary.href} onClick={() => onClick(secondary.label, secondary.href)}>{secondary.label}</Link>
              </Button>
            )}
          </div>
        </div>
        <div className="relative min-h-64 md:min-h-80">
          <Image src={image.src} alt={image.alt} fill sizes="(min-width: 768px) 520px, 100vw" className="object-cover" />
        </div>
      </motion.div>
    </SiteSection>
  );
};

export default CtaBand;
