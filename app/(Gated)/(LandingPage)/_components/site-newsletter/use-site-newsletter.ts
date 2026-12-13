'use client';

import { useCallback, useState } from 'react';
import type { FormEvent } from 'react';
import { useDispatch } from 'react-redux';
import { useAnalytics } from '@/hooks/use-analytics';
import { subscribeNewsletter } from '@/store/reducers/newsletter-slice';
import type { AppDispatch } from '@/store/store';

export const useSiteNewsletter = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { trackNewsletterSubscribe, trackCTA } = useAnalytics();
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submit = useCallback((event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    trackNewsletterSubscribe({ sourceSection: 'landing_newsletter_card' });
    dispatch(subscribeNewsletter({ email }))
      .then(() => setEmail(''))
      .finally(() => setIsSubmitting(false));
  }, [dispatch, email, trackNewsletterSubscribe]);

  const onAskClick = useCallback((destination: string) => {
    trackCTA({ section: 'newsletter', ctaName: 'ask_legal_question', destination });
  }, [trackCTA]);

  return { email, setEmail, isSubmitting, submit, onAskClick };
};
