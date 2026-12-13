'use client';

import { useCallback, useState } from 'react';
import type { FormEvent } from 'react';
import { useDispatch } from 'react-redux';
import { useAnalytics } from '@/hooks/use-analytics';
import { subscribeNewsletter } from '@/store/reducers/newsletter-slice';
import type { AppDispatch } from '@/store/store';

export const useFooterNewsletter = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { trackNewsletterSubscribe } = useAnalytics();
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submit = useCallback((event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    trackNewsletterSubscribe({ sourceSection: 'footer_newsletter' });
    dispatch(subscribeNewsletter({ email }))
      .then(() => setEmail(''))
      .finally(() => setIsSubmitting(false));
  }, [dispatch, email, trackNewsletterSubscribe]);

  return { email, setEmail, isSubmitting, submit };
};
