export type ContactTopic = 'general' | 'account' | 'lawyer' | 'partnership';

export interface ContactRoute {
  title: string;
  body: string;
  link: { label: string; href: string };
}

export interface ContactChannel {
  label: string;
  value: string;
  href: string;
}
