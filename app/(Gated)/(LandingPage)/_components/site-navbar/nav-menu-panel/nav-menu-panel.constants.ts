import type { LucideIcon } from "lucide-react";
import { BookA, BookOpen, FileText, Gavel, MessageSquare, PenLine, Scale } from "lucide-react";

export const NAV_ITEM_ICONS: Record<string, LucideIcon> = {
  message: MessageSquare,
  file: FileText,
  pen: PenLine,
  scale: Scale,
  book: BookOpen,
  gavel: Gavel,
  dictionary: BookA,
};

export const NAV_PREVIEW_IMAGES: Record<string, string> = {
  "/features/legal-ai-chat": "/home/features-ask.webp",
  "/features/document-summarizer": "/home/features-summarizer.webp",
  "/features/legal-drafting": "/home/features-drafting.webp",
  "/features/case-law-search": "/home/library-case.webp",
  "/acts": "/home/library-acts.webp",
  "/case-laws": "/home/library-case.webp",
  "/legal-dictionary": "/home/library-dict.webp",
};

export const NAV_MENU_DEFAULT_PREVIEW: Record<string, { image: string; title: string; body: string }> = {
  features: { image: "/home/features-ask.webp", title: "Legal AI chat", body: "Ask about the law in plain words" },
  library: { image: "/home/library-acts.webp", title: "Acts", body: "Every Act, section by section" },
  resources: { image: "/home/library-guides.webp", title: "Guides and templates", body: "Step-by-step help for common legal tasks" },
};

export const NAV_PRICING = { label: "See pricing", href: "/pricing" };
