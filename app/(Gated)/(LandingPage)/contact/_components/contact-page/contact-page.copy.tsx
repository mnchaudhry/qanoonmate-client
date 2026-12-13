import type { ContactChannel, ContactRoute, ContactTopic } from './contact-page.types';

export const CONTACT_HERO_COPY = {
  breadcrumbs: [{ label: 'Home', href: '/' }, { label: 'Contact', href: '/contact' }],
  title: ['Contact', 'QanoonMate'],
};

export const CONTACT_CHANNELS: ContactChannel[] = [
  { label: 'Email', value: 'contact@qanoonmate.com', href: 'mailto:contact@qanoonmate.com' },
];

export const CONTACT_SOCIAL_LABEL = 'Follow us';

export const CONTACT_FORM_COPY = {
  title: 'Write to us',
  note: 'This opens your email app with the message filled in, ready to send.',
  name: 'Your name',
  email: 'Your email',
  topic: 'What is it about?',
  message: 'Your message',
  messagePlaceholder: 'Tell us what you need help with.',
  submit: 'Open in email app',
  to: 'contact@qanoonmate.com',
};

export const CONTACT_TOPICS: { id: ContactTopic; label: string }[] = [
  { id: 'general', label: 'A general question' },
  { id: 'account', label: 'My account or credits' },
  { id: 'lawyer', label: 'Joining as a lawyer' },
  { id: 'partnership', label: 'Working together' },
];

export const CONTACT_ROUTES_COPY = { title: 'You may not need to write' };

export const CONTACT_ROUTES: ContactRoute[] = [
  { title: 'A question about the law', body: 'Ask the legal AI chat. The answer names the Act or judgment it used.', link: { label: 'Ask a legal question', href: '/chat' } },
  { title: 'Help with your own case', body: 'Book a verified lawyer by the hour or for a fixed price.', link: { label: 'Find a lawyer', href: '/lawyers' } },
  { title: 'Questions about credits', body: 'See what each package costs and what it covers.', link: { label: 'See pricing', href: '/pricing' } },
];
