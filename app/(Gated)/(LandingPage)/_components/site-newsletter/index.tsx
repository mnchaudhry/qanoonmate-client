'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { NEWSLETTER_CHAT_HREF, NEWSLETTER_IMAGE } from './site-newsletter.constants';
import { NEWSLETTER_COPY } from './site-newsletter.copy';
import { useSiteNewsletter } from './use-site-newsletter';

const SiteNewsletter = () => {
  const { email, setEmail, isSubmitting, submit, onAskClick } = useSiteNewsletter();

  return (
    <section className="bg-background px-4 py-16 md:px-6 md:py-24">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-foreground">
        <Image src={NEWSLETTER_IMAGE} alt={NEWSLETTER_COPY.imageAlt} fill sizes="(min-width: 1152px) 1152px, 100vw" className="object-cover object-right" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/0 md:via-black/40" />
        <div className="relative flex min-h-[28rem] max-w-xl flex-col justify-center gap-6 p-8 md:p-14">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">{NEWSLETTER_COPY.eyebrow}</span>
          <h2 className="text-balance text-3xl font-semibold tracking-tight text-white md:text-4xl lg:text-5xl">{NEWSLETTER_COPY.title}</h2>
          <p className="text-base leading-relaxed text-white/75 md:text-lg">{NEWSLETTER_COPY.description}</p>

          <form onSubmit={submit} className="flex flex-col gap-2 sm:flex-row sm:rounded-full sm:bg-white sm:p-1.5">
            <label htmlFor="site-newsletter-email" className="sr-only">{NEWSLETTER_COPY.emailLabel}</label>
            <input
              id="site-newsletter-email"
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder={NEWSLETTER_COPY.placeholder}
              className="h-11 w-full min-w-0 rounded-full bg-white px-5 sm:flex-1 text-sm text-foreground outline-none placeholder:text-muted-foreground sm:bg-transparent"
            />
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? NEWSLETTER_COPY.subscribing : NEWSLETTER_COPY.subscribe}
            </Button>
          </form>

          <div className="flex flex-col gap-2 text-sm text-white/70">
            <span>{NEWSLETTER_COPY.note}</span>
            <span>
              {NEWSLETTER_COPY.askPrompt}{' '}
              <Link href={NEWSLETTER_CHAT_HREF} onClick={() => onAskClick(NEWSLETTER_CHAT_HREF)} className="inline-flex items-center gap-1 font-medium text-white underline decoration-primary underline-offset-4">
                {NEWSLETTER_COPY.ask}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SiteNewsletter;
