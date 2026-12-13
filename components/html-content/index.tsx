"use client";

import { useHtmlContent } from "./use-html-content";

interface HtmlContentProps {
  html: string;
  className?: string;
}

export const HtmlContent = ({ html, className }: HtmlContentProps) => {
  const ref = useHtmlContent(html);
  return <section ref={ref} className={className} />;
};
