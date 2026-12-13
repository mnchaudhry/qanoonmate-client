'use client';

import Link from 'next/link';
import { ArrowRight, Mail, MessageCircleQuestion } from 'lucide-react';
import { Button } from '@/components/ui/button';
import StructuredData from '@/components/structured-data';
import { cn } from '@/lib/utils';
import { SECTION_TONE_CLASSES } from '../site-kit.constants';
import type { SiteFaqProps } from '../site-kit.types';
import FaqRow from './faq-row';
import { SITE_FAQ_CHAT_HREF, SITE_FAQ_EMAIL_HREF } from './site-faq.constants';
import { SITE_FAQ_COPY } from './site-faq.copy';
import { toFaqStructuredData } from './site-faq.utils';
import { useSiteFaq } from './use-site-faq';

const SiteFaq = ({ tone = 'surface', eyebrow = SITE_FAQ_COPY.eyebrow, title, description, items }: SiteFaqProps) => {
  const { openIndex, toggle } = useSiteFaq();

  return (
    <section className={cn('px-4 py-16 md:px-6 md:py-24', SECTION_TONE_CLASSES[tone])}>
      <StructuredData data={toFaqStructuredData(items)} />
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-20">
        <div className="flex flex-col gap-8 self-start lg:sticky lg:top-28">
          <div className="flex flex-col gap-4">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">{eyebrow}</span>
            <h2 className="text-balance text-3xl font-semibold tracking-tight text-foreground md:text-4xl lg:text-5xl">{title}</h2>
            {description && <p className="text-base leading-relaxed text-muted-foreground md:text-lg">{description}</p>}
          </div>
          <div className="rounded-2xl border border-border bg-background p-6">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <MessageCircleQuestion className="h-5 w-5" />
            </span>
            <p className="mt-4 text-base font-semibold text-foreground">{SITE_FAQ_COPY.helpTitle}</p>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{SITE_FAQ_COPY.helpText}</p>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <Button size="sm" className="px-4" asChild>
                <Link href={SITE_FAQ_CHAT_HREF}>
                  {SITE_FAQ_COPY.ask}
                  <ArrowRight />
                </Link>
              </Button>
              <Button size="sm" variant="ghost" className="px-4 text-muted-foreground hover:text-foreground" asChild>
                <a href={SITE_FAQ_EMAIL_HREF}>
                  <Mail />
                  {SITE_FAQ_COPY.email}
                </a>
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t border-border">
          {items.map((item, index) => (
            <FaqRow key={item.question} item={item} index={index} isOpen={openIndex === index} onToggle={() => toggle(index)} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SiteFaq;
