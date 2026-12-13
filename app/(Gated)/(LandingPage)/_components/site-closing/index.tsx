'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { reveal } from '../site-kit/site-kit.utils';
import QuestionMarqueeRow from './question-marquee-row';
import { CLOSING_MARQUEE_MASK } from './site-closing.constants';
import { CLOSING_QUESTIONS, SITE_CLOSING_COPY } from './site-closing.copy';

const SiteClosing = () => (
  <section className="px-6 pb-0 pt-24 md:px-10 md:pt-32">
    <div className="relative mx-auto max-w-6xl overflow-hidden rounded-t-3xl bg-canvas pt-20 md:pt-28">
      <motion.div {...reveal()} className="relative z-10 mx-auto flex max-w-3xl flex-col items-center gap-6 px-6 text-center">
        <h2 className="text-balance text-4xl font-medium leading-none tracking-tighter text-foreground sm:text-5xl md:text-6xl">{SITE_CLOSING_COPY.title}</h2>
        <p className="max-w-lg text-balance text-base leading-relaxed text-muted-foreground md:text-lg">{SITE_CLOSING_COPY.body}</p>
        <Button asChild className="mt-2">
          <Link href={SITE_CLOSING_COPY.chatHref}>
            {SITE_CLOSING_COPY.cta}
            <ArrowRight />
          </Link>
        </Button>
      </motion.div>
      <div className="mt-20 flex -rotate-2 flex-col gap-4 pb-16 md:mt-24 md:pb-20" style={CLOSING_MARQUEE_MASK}>
        <QuestionMarqueeRow items={CLOSING_QUESTIONS} />
        <QuestionMarqueeRow items={[...CLOSING_QUESTIONS].reverse()} reverse />
      </div>
    </div>
  </section>
);

export default SiteClosing;
