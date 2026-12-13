'use client';

import type { FormEvent } from 'react';
import { useCallback, useState } from 'react';
import { CONTACT_FORM_COPY, CONTACT_TOPICS } from '../contact-page.copy';
import type { ContactTopic } from '../contact-page.types';

export const useContactForm = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<ContactTopic>('general');
  const [message, setMessage] = useState('');

  const submit = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const topicLabel = CONTACT_TOPICS.find((item) => item.id === topic)?.label ?? '';
      const subject = encodeURIComponent(`${topicLabel} (from ${name})`);
      const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
      window.location.href = `mailto:${CONTACT_FORM_COPY.to}?subject=${subject}&body=${body}`;
    },
    [email, message, name, topic],
  );

  return { name, setName, email, setEmail, topic, setTopic, message, setMessage, submit };
};
