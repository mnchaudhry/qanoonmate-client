import type { LucideIcon } from 'lucide-react';
import { BookOpen, Calculator, FileText, MessageSquare, Scale, ScrollText, Sparkles, UserRound } from 'lucide-react';
import type { SectionTone, SiteIconName } from './site-kit.types';

export const SECTION_TONE_CLASSES: Record<SectionTone, string> = {
  background: 'bg-background',
  surface: 'bg-surface',
  dark: 'bg-primary-dark',
};

export const REVEAL_EASE = [0.22, 1, 0.36, 1] as const;

export const SITE_ICONS: Record<SiteIconName, LucideIcon> = {
  message: MessageSquare,
  book: BookOpen,
  file: FileText,
  scroll: ScrollText,
  user: UserRound,
  scale: Scale,
  calculator: Calculator,
  sparkles: Sparkles,
};
