import { BookOpen, FileText, MessageSquare, ScrollText, UserRound } from 'lucide-react';
import { SITE_HREFS } from '../../../_components/site-links/site-links.constants';

export const CORE_FEATURE_ITEMS = [
  { id: 'chat', href: SITE_HREFS.legalAiChat, icon: MessageSquare, imageSrc: '/home/features-ask.webp', imagePosition: 'object-center' },
  { id: 'library', href: SITE_HREFS.acts, icon: BookOpen, imageSrc: '/home/features-library.webp', imagePosition: 'object-center' },
  { id: 'drafting', href: SITE_HREFS.legalDrafting, icon: FileText, imageSrc: '/home/features-drafting.webp', imagePosition: 'object-center' },
  { id: 'summarizer', href: SITE_HREFS.documentSummarizer, icon: ScrollText, imageSrc: '/home/features-summarizer.webp', imagePosition: 'object-center' },
  { id: 'lawyers', href: SITE_HREFS.lawyers, icon: UserRound, imageSrc: '/home/features-lawyers.webp', imagePosition: 'object-center' },
] as const;

export const CORE_FEATURES_ALL_HREF = SITE_HREFS.features;
