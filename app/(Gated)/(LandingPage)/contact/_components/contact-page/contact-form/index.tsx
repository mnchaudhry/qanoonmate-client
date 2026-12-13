'use client';

import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { CONTACT_FORM_COPY, CONTACT_TOPICS } from '../contact-page.copy';
import { CONTACT_FIELD_CLASS } from '../contact-page.constants';
import { useContactForm } from './use-contact-form';


const ContactForm = () => {
  const form = useContactForm();

  return (
    <form onSubmit={form.submit} className="flex flex-col gap-6 rounded-3xl bg-secondary p-6 md:p-8">
      <h2 className="text-2xl font-medium tracking-tight text-foreground">{CONTACT_FORM_COPY.title}</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm font-medium text-foreground">
          {CONTACT_FORM_COPY.name}
          <input required value={form.name} onChange={(event) => form.setName(event.target.value)} className={CONTACT_FIELD_CLASS} autoComplete="name" />
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium text-foreground">
          {CONTACT_FORM_COPY.email}
          <input required type="email" value={form.email} onChange={(event) => form.setEmail(event.target.value)} className={CONTACT_FIELD_CLASS} autoComplete="email" />
        </label>
      </div>
      <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 text-sm font-medium text-foreground">{CONTACT_FORM_COPY.topic}</legend>
        <div className="flex flex-wrap gap-2">
          {CONTACT_TOPICS.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={form.topic === item.id}
              onClick={() => form.setTopic(item.id)}
              className={cn('rounded-full border px-4 py-2 text-sm transition-colors', {
                'border-foreground bg-foreground text-background': form.topic === item.id,
                'border-border bg-background text-foreground hover:bg-background/60': form.topic !== item.id,
              })}
            >
              {item.label}
            </button>
          ))}
        </div>
      </fieldset>
      <label className="flex flex-col gap-2 text-sm font-medium text-foreground">
        {CONTACT_FORM_COPY.message}
        <textarea
          required
          rows={6}
          value={form.message}
          onChange={(event) => form.setMessage(event.target.value)}
          placeholder={CONTACT_FORM_COPY.messagePlaceholder}
          className="w-full resize-none rounded-2xl border border-border bg-background px-4 py-3 text-base text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
        />
      </label>
      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">{CONTACT_FORM_COPY.note}</p>
        <Button type="submit" className="shrink-0">
          {CONTACT_FORM_COPY.submit}
          <ArrowRight />
        </Button>
      </div>
    </form>
  );
};

export default ContactForm;
