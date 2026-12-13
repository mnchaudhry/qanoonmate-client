'use client';

import Link from 'next/link';
import { ArrowRight, Mail, MessageCircleQuestion } from 'lucide-react';
import { Button } from '@/components/ui/button';
import StructuredData from '@/components/structured-data';
import FaqRow from './faq-row';
import { FAQ_CHAT_HREF, FAQ_EMAIL_HREF } from './home-faq.constants';
import { FAQ_COPY, FAQ_ITEMS } from './home-faq.copy';
import { toFaqStructuredData } from './home-faq.utils';
import { useHomeFaq } from './use-home-faq';

const HomeFaq = () => {
  const { openIndex, toggle } = useHomeFaq();

  return (
    <section className="bg-surface px-4 py-16 md:px-6 md:py-24">
      <StructuredData data={toFaqStructuredData(FAQ_ITEMS)} />
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-20">
        <div className="flex flex-col gap-8 self-start lg:sticky lg:top-28">
          <div className="flex flex-col gap-4">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">{FAQ_COPY.eyebrow}</span>
            <h2 className="text-balance text-3xl font-semibold tracking-tight text-foreground md:text-4xl lg:text-5xl">{FAQ_COPY.title}</h2>
            <p className="text-base leading-relaxed text-muted-foreground md:text-lg">{FAQ_COPY.description}</p>
          </div>
          <div className="rounded-2xl border border-border bg-background p-6">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <MessageCircleQuestion className="h-5 w-5" />
            </span>
            <p className="mt-4 text-base font-semibold text-foreground">{FAQ_COPY.helpTitle}</p>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{FAQ_COPY.helpText}</p>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <Button size="sm" className="px-4" asChild>
                <Link href={FAQ_CHAT_HREF}>
                  {FAQ_COPY.ask}
                  <ArrowRight />
                </Link>
              </Button>
              <Button size="sm" variant="ghost" className="px-4 text-muted-foreground hover:text-foreground" asChild>
                <a href={FAQ_EMAIL_HREF}>
                  <Mail />
                  {FAQ_COPY.email}
                </a>
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t border-border">
          {FAQ_ITEMS.map((item, index) => (
            <FaqRow key={item.question} item={item} index={index} isOpen={openIndex === index} onToggle={() => toggle(index)} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeFaq;
