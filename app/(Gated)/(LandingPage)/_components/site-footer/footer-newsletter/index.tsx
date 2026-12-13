"use client";

import { ArrowRight } from "lucide-react";
import { FOOTER_NEWSLETTER_COPY } from "./footer-newsletter.copy";
import { useFooterNewsletter } from "./use-footer-newsletter";

const FooterNewsletter = () => {
  const newsletter = useFooterNewsletter();

  return (
    <div className="flex flex-col gap-6 rounded-3xl bg-white/5 p-6 md:flex-row md:items-center md:justify-between md:p-8">
      <div className="flex max-w-md flex-col gap-1.5">
        <p className="text-lg font-medium text-white">{FOOTER_NEWSLETTER_COPY.title}</p>
        <p className="text-sm leading-relaxed text-white/60">{FOOTER_NEWSLETTER_COPY.description}</p>
      </div>
      <form onSubmit={newsletter.submit} className="flex w-full items-center gap-1 rounded-full bg-white p-1 md:max-w-sm">
        <label htmlFor="footer-newsletter-email" className="sr-only">
          {FOOTER_NEWSLETTER_COPY.placeholder}
        </label>
        <input
          id="footer-newsletter-email"
          type="email"
          required
          value={newsletter.email}
          onChange={(event) => newsletter.setEmail(event.target.value)}
          placeholder={FOOTER_NEWSLETTER_COPY.placeholder}
          className="h-10 min-w-0 flex-1 bg-transparent px-4 text-sm text-neutral-900 outline-none placeholder:text-neutral-500"
        />
        <button
          type="submit"
          disabled={newsletter.isSubmitting}
          className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
        >
          {newsletter.isSubmitting ? FOOTER_NEWSLETTER_COPY.subscribing : FOOTER_NEWSLETTER_COPY.subscribe}
          <ArrowRight className="h-4 w-4" aria-hidden />
        </button>
      </form>
    </div>
  );
};

export default FooterNewsletter;
